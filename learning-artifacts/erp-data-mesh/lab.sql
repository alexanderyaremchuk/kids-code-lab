-- Synthetic teaching data only. SQLite; all timestamps are fixed-width UTC.
-- Orders are a fixed snapshot. Only the receipt stream changes in this lab.
CREATE TABLE lab_context (
    singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
    cutoff TEXT NOT NULL
);
INSERT INTO lab_context VALUES (1, '2026-12-06T09:00:00Z');

CREATE TABLE source_order_lines (
    source_system TEXT NOT NULL,
    company TEXT NOT NULL,
    purchase_order TEXT NOT NULL,
    line INTEGER NOT NULL,
    item TEXT NOT NULL,
    ordered_qty INTEGER NOT NULL CHECK (ordered_qty > 0),
    uom TEXT NOT NULL CHECK (uom = 'pcs'),
    due_date TEXT NOT NULL,
    PRIMARY KEY (source_system, company, purchase_order, line)
);
INSERT INTO source_order_lines VALUES
    ('ERP1', 'DK01', 'PO100', 10, 'MIC', 100, 'pcs', '2026-12-04'),
    ('ERP1', 'DK01', 'PO100', 20, 'BAT',  50, 'pcs', '2026-12-07'),
    ('ERP1', 'DK01', 'PO200', 10, 'CASE', 80, 'pcs', '2026-12-03'),
    ('ERP1', 'DE01', 'PO100', 10, 'MIC',  30, 'pcs', '2026-12-04');

CREATE TABLE raw_receipt_messages (
    message_id INTEGER PRIMARY KEY,
    source_system TEXT NOT NULL,
    company TEXT NOT NULL,
    receipt_event_id TEXT NOT NULL,
    purchase_order TEXT NOT NULL,
    line INTEGER NOT NULL,
    receipt_qty INTEGER NOT NULL CHECK (receipt_qty > 0),
    uom TEXT NOT NULL CHECK (uom = 'pcs'),
    occurred_at TEXT NOT NULL,
    ingested_at TEXT NOT NULL
);

-- A repeated event ID must have the same business payload. Arrival metadata
-- can differ. This lab rejects conflicts; it never silently keeps a revision.
CREATE TRIGGER reject_receipt_payload_conflict
BEFORE INSERT ON raw_receipt_messages
WHEN EXISTS (
    SELECT 1 FROM raw_receipt_messages r
    WHERE r.source_system = NEW.source_system
      AND r.company = NEW.company
      AND r.receipt_event_id = NEW.receipt_event_id
      AND (r.purchase_order <> NEW.purchase_order OR r.line <> NEW.line
        OR r.receipt_qty <> NEW.receipt_qty OR r.uom <> NEW.uom
        OR r.occurred_at <> NEW.occurred_at)
)
BEGIN
    SELECT RAISE(ABORT, 'Conflicting payload for immutable receipt event');
END;

INSERT INTO raw_receipt_messages VALUES
    (1, 'ERP1', 'DK01', 'R1', 'PO100', 10, 40, 'pcs', '2026-12-02T10:00:00Z', '2026-12-02T10:05:00Z'),
    (2, 'ERP1', 'DK01', 'R1', 'PO100', 10, 40, 'pcs', '2026-12-02T10:00:00Z', '2026-12-03T08:00:00Z'),
    (3, 'ERP1', 'DK01', 'R2', 'PO100', 10, 20, 'pcs', '2026-12-04T08:00:00Z', '2026-12-04T08:05:00Z'),
    (4, 'ERP1', 'DK01', 'R3', 'PO200', 10, 80, 'pcs', '2026-12-03T11:00:00Z', '2026-12-03T11:05:00Z'),
    (5, 'ERP1', 'DE01', 'R1', 'PO100', 10, 30, 'pcs', '2026-12-04T09:00:00Z', '2026-12-04T09:05:00Z');

-- Separate operational evidence: a successful source synchronization check.
-- No receipt activity is required for this checkpoint to advance.
CREATE TABLE logistics_sync_status (
    source_system TEXT NOT NULL,
    company TEXT NOT NULL,
    last_successful_sync_at TEXT NOT NULL,
    PRIMARY KEY (source_system, company)
);
INSERT INTO logistics_sync_status VALUES
    ('ERP1', 'DK01', '2026-12-06T08:55:00Z'),
    ('ERP1', 'DE01', '2026-12-06T08:55:00Z');

-- Product 1: one row per full purchase-order-line key.
CREATE VIEW procurement_order_lines_v1 AS
SELECT source_system, company, purchase_order, line,
       item, ordered_qty, uom, due_date
FROM source_order_lines;

-- Product 2: one immutable receipt event, as known at the selected cutoff.
CREATE VIEW logistics_receipts_v1 AS
WITH ranked AS (
    SELECT r.*,
           ROW_NUMBER() OVER (
               PARTITION BY source_system, company, receipt_event_id
               ORDER BY ingested_at, message_id
           ) AS arrival_rank
    FROM raw_receipt_messages r
    CROSS JOIN lab_context c
    WHERE r.occurred_at <= c.cutoff AND r.ingested_at <= c.cutoff
)
SELECT source_system, company, receipt_event_id, purchase_order, line,
       receipt_qty, uom, occurred_at, ingested_at
FROM ranked
WHERE arrival_rank = 1;

-- Product 3: Procurement owns this derived decision-support product.
-- First convert receipts to the order-line grain, then join on the full key.
CREATE VIEW procurement_backlog_v1 AS
WITH receipt_totals AS (
    SELECT source_system, company, purchase_order, line,
           SUM(receipt_qty) AS received_qty
    FROM logistics_receipts_v1
    GROUP BY source_system, company, purchase_order, line
), balances AS (
    SELECT o.*, COALESCE(r.received_qty, 0) AS received_qty,
           CASE WHEN o.ordered_qty > COALESCE(r.received_qty, 0)
                THEN o.ordered_qty - COALESCE(r.received_qty, 0)
                ELSE 0 END AS outstanding_qty,
           c.cutoff
    FROM procurement_order_lines_v1 o
    LEFT JOIN receipt_totals r
      ON r.source_system = o.source_system AND r.company = o.company
     AND r.purchase_order = o.purchase_order AND r.line = o.line
    CROSS JOIN lab_context c
)
SELECT *, CASE WHEN due_date < SUBSTR(cutoff, 1, 10)
                    AND outstanding_qty > 0
               THEN outstanding_qty ELSE 0 END AS overdue_qty
FROM balances;
