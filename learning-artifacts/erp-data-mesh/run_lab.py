#!/usr/bin/env python3
"""Run the synthetic ERP lab in memory; no packages, network, or disk database."""

from contextlib import closing
from datetime import datetime
from pathlib import Path
import sqlite3


SQL = Path(__file__).with_name("lab.sql").read_text(encoding="utf-8")
ORDER = "CASE company WHEN 'DK01' THEN 0 ELSE 1 END, purchase_order, line"
RESULT = (
    "SELECT company, purchase_order, line, ordered_qty, received_qty, "
    "outstanding_qty, overdue_qty FROM procurement_backlog_v1 ORDER BY " + ORDER
)
EXPECTED = [
    ("DK01", "PO100", 10, 100, 60, 40, 40),
    ("DK01", "PO100", 20, 50, 0, 50, 0),
    ("DK01", "PO200", 10, 80, 80, 0, 0),
    ("DE01", "PO100", 10, 30, 30, 0, 0),
]
LATE_RECEIPT = (
    6, "ERP1", "DK01", "R4", "PO100", 10, 40, "pcs",
    "2026-12-05T14:00:00Z", "2026-12-06T12:00:00Z",
)
INSERT_RECEIPT = "INSERT INTO raw_receipt_messages VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"


def new_lab():
    connection = sqlite3.connect(":memory:")
    connection.executescript(SQL)
    return connection


def rows(connection):
    return connection.execute(RESULT).fetchall()


def print_rows(result):
    print("Company  PO     Line  Ordered  Received  Outstanding  Overdue (pcs)")
    for company, po, line, ordered, received, outstanding, overdue in result:
        print(f"{company:7}  {po:5}  {line:4}  {ordered:7}  {received:8}  {outstanding:11}  {overdue:7}")


def deliberately_wrong(connection, raw_messages=False):
    # These are teaching counterexamples. Never use either as the product query.
    source = "raw_receipt_messages" if raw_messages else "logistics_receipts_v1"
    company_join = "AND r.company = o.company" if raw_messages else ""
    query = f"""
        WITH totals AS (
            SELECT o.company, o.purchase_order, o.line, o.ordered_qty, o.due_date,
                   COALESCE(SUM(r.receipt_qty), 0) AS received_qty, c.cutoff
            FROM procurement_order_lines_v1 o
            CROSS JOIN lab_context c
            LEFT JOIN {source} r
              ON r.source_system = o.source_system
             {company_join}
             AND r.purchase_order = o.purchase_order AND r.line = o.line
             AND r.occurred_at <= c.cutoff AND r.ingested_at <= c.cutoff
            GROUP BY o.company, o.purchase_order, o.line, o.ordered_qty, o.due_date, c.cutoff
        ), balances AS (
            SELECT *, CASE WHEN ordered_qty > received_qty
                           THEN ordered_qty - received_qty ELSE 0 END AS outstanding_qty
            FROM totals
        )
        SELECT company, purchase_order, line, ordered_qty, received_qty, outstanding_qty,
               CASE WHEN due_date < SUBSTR(cutoff, 1, 10) AND outstanding_qty > 0
                    THEN outstanding_qty ELSE 0 END AS overdue_qty
        FROM balances ORDER BY {ORDER}
    """
    return connection.execute(query).fetchall()


def freshness(connection, company):
    cutoff = connection.execute("SELECT cutoff FROM lab_context").fetchone()[0]
    checkpoint = connection.execute(
        "SELECT last_successful_sync_at FROM logistics_sync_status "
        "WHERE source_system = 'ERP1' AND company = ?", (company,),
    ).fetchone()
    if checkpoint is None:
        return "UNKNOWN"
    parse = lambda value: datetime.fromisoformat(value.replace("Z", "+00:00"))
    age_minutes = (parse(cutoff) - parse(checkpoint[0])).total_seconds() / 60
    if age_minutes < 0:  # A future checkpoint cannot establish health at this cutoff.
        return "UNKNOWN"
    return "FRESH" if age_minutes <= 15 else "STALE"


def require(condition, label):
    # Explicit checks still run with python -O.
    if not condition:
        raise AssertionError(label)
    print(f"PASS: {label}")


def main():
    print("SYNTHETIC ERP DATA MESH LAB — SQLite in memory")
    print("Cutoff: 2026-12-06T09:00:00Z; fixed order snapshot; quantity only.\n")
    with closing(new_lab()) as db:
        print("1. Correct products: 5 messages become 4 immutable receipt events.")
        print_rows(rows(db))
        print("Correct overdue quantity: 40 pcs.\n")
        require(rows(db) == EXPECTED, "baseline balances and overdue quantity")
        require(db.execute("SELECT COUNT(*) FROM logistics_receipts_v1").fetchone()[0] == 4,
                "duplicate replay removed; both companies retain their own R1")
        require(rows(db)[0][4] == 60 and rows(db)[3][4] == 30,
                "company key isolates the two PO100/10 lines")
        print("\n2. WRONG: count raw messages as receipts (replay counted twice).")
        raw_result = deliberately_wrong(db, raw_messages=True)
        print_rows(raw_result)
        require(raw_result[0][4:] == (100, 0, 0), "raw-query counterexample hides 40 overdue pcs")
        print("\n3. WRONG: deduplicate, then omit company from the join.")
        cross_company = deliberately_wrong(db)
        print_rows(cross_company)
        require(cross_company[0][4:] == (90, 10, 10)
                and cross_company[3][4:] == (90, 0, 0),
                "missing-company counterexample mixes 60 DK and 30 DE pcs")

    print("\n4. Replay and conflict checks (isolated scenarios).")
    with closing(new_lab()) as db:
        replay = (99, "ERP1", "DK01", "R1", "PO100", 10, 40, "pcs",
                  "2026-12-02T10:00:00Z", "2026-12-05T08:00:00Z")
        db.execute(INSERT_RECEIPT, replay)
        require(rows(db) == EXPECTED, "another exact replay leaves the result unchanged")
        conflict = (100, "ERP1", "DK01", "R1", "PO100", 10, 41, "pcs",
                    "2026-12-02T10:00:00Z", "2026-12-05T09:00:00Z")
        rejected = False
        try:
            db.execute(INSERT_RECEIPT, conflict)
        except sqlite3.IntegrityError as error:
            rejected = "Conflicting payload" in str(error)
        require(rejected and rows(db) == EXPECTED,
                "same event ID with changed quantity is rejected, not treated as a revision")

    print("\n5. Empty and fresh is different from empty and stale.")
    with closing(new_lab()) as db:
        db.execute("INSERT INTO logistics_sync_status VALUES ('ERP1', 'CZ01', '2026-12-06T08:55:00Z')")
        count = db.execute("SELECT COUNT(*) FROM logistics_receipts_v1 WHERE company = 'CZ01'").fetchone()[0]
        require(count == 0 and freshness(db, "CZ01") == "FRESH", "empty receipt set can be fresh")
        print("CZ01: 0 known receipts, FRESH source sync (5 minutes old).")
        db.execute("UPDATE logistics_sync_status SET last_successful_sync_at = '2026-12-06T07:55:00Z' WHERE company = 'CZ01'")
        require(count == 0 and freshness(db, "CZ01") == "STALE", "empty receipt set can instead be stale")
        print("CZ01: 0 known receipts, STALE source sync (65 minutes old); do not infer no activity.")
        require(freshness(db, "NO_CHECKPOINT") == "UNKNOWN", "missing health evidence stays unknown")

    print("\n6. Late arrival: R4 happened on Dec 5 but arrived on Dec 6 at 12:00Z.")
    with closing(new_lab()) as db:
        db.execute(INSERT_RECEIPT, LATE_RECEIPT)
        require(rows(db) == EXPECTED, "09:00 cutoff excludes information arriving at 12:00")
        print("At 09:00: DK01/PO100/10 received=60, outstanding=40, overdue=40.")
        db.execute("UPDATE lab_context SET cutoff = '2026-12-06T13:00:00Z'")
        later = rows(db)
        require(later[0][4:] == (100, 0, 0) and sum(row[6] for row in later) == 0,
                "13:00 cutoff includes R4 and clears overdue quantity")
        print("At 13:00: DK01/PO100/10 received=100, outstanding=0, overdue=0.")
        print("The historical 09:00 answer remains an answer about what was known at 09:00.")
    print("\nAll 12 checks passed. Azure SQL translation was NOT executed.")


if __name__ == "__main__":
    main()
