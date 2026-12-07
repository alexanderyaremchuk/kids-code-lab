# ERP data mesh teaching lab

This small synthetic example answers: **Which purchase-order quantities are overdue, using receipts known at a particular cutoff?** It makes the source ownership, product interfaces, shared identifiers, and downstream calculation concrete. The ERP and company identifiers are invented. No organizational systems were accessed and nothing was deployed.

From the repository root, run with Python 3 and its standard-library SQLite module:

```sh
python3 learning-artifacts/erp-data-mesh/run_lab.py
```

The runner creates a new database in memory, loads [lab.sql](lab.sql), prints correct and deliberately incorrect results, and runs 12 checks. It uses no external packages or network and leaves no database file. [azure-sql.sql](azure-sql.sql) translates the schema, views, and examples to T-SQL. **The Azure SQL translation has not been executed against SQL Server.** Its `GO` separators require a compatible SQL client; `GO` is not a statement to send directly through a .NET `SqlCommand`.

**Start by predicting the answer.** At `2026-12-06T09:00:00Z`, there are four fixed purchase-order lines and five receipt messages. Two messages report the same DK receipt. Another company legitimately has the same PO number, line number, and receipt-event label.

| Company / PO / line | Ordered pcs | Due | Correct received pcs | Outstanding pcs | Overdue pcs |
|---|---:|---|---:|---:|---:|
| DK01 / PO100 / 10 | 100 | Dec 4 | 60 | 40 | 40 |
| DK01 / PO100 / 20 | 50 | Dec 7 | 0 | 50 | 0 |
| DK01 / PO200 / 10 | 80 | Dec 3 | 80 | 0 | 0 |
| DE01 / PO100 / 10 | 30 | Dec 4 | 30 | 0 | 0 |

All rows use source system `ERP1` and unit `pcs`. The lab defines overdue as `due_date < UTC cutoff date` and positive outstanding quantity. A line due on Dec 6 would not yet be overdue at this cutoff. Production calendars and local business time may require different rules.

**Proposed owners make the products meaningful.** These are teaching assignments, not claims about an actual organization.

| Proposed owner | Product or responsibility |
|---|---|
| Procurement team | `procurement_order_lines_v1`: one row per full PO-line key; owns quantity and due-date meaning. |
| Logistics team | `logistics_receipts_v1`: one immutable receipt event; owns receipt identity, replay handling, physical event time, and ingestion health. |
| Procurement team | `procurement_backlog_v1`: combines both products and owns the overdue definition and consumer support. |
| Platform team | Reusable ingestion, deployment, identity, monitoring, and access capabilities. These are represented minimally in the local lab, not built as cloud services. |
| Domain and platform representatives | Agree keys, timestamp and unit conventions, access expectations, and how reliability is reported. |

**Inspect the receipt contract.** This example is deliberately small; the SQL views alone are not a complete production data product.

```yaml
name: logistics_receipts_v1
owner: Logistics team                  # proposed teaching owner
grain: one immutable receipt event
key: [source_system, company, receipt_event_id]
order_line_key: [source_system, company, purchase_order, line]
quantity: positive integer in pcs
business_time: occurred_at in UTC
knowledge_time: ingested_at in UTC
replay_rule: identical key and business payload count once
conflict_rule: same key with changed payload is rejected
freshness_example: successful source sync within 15 minutes
change_rule: breaking meaning or schema changes require a new version
access_example: authorized procurement consumers, read-only
```

The last three entries are proposed policies. Only the freshness calculation is demonstrated; this lab does not implement authentication, authorization, a deployment pipeline, or version migration. The 15-minute threshold is illustrative. Ingestion uses inserts; permissions restricting updates and deletes would be required for an actual append-only source.

**Follow the calculation in order.**

1. Filter receipts on both `occurred_at <= cutoff` and `ingested_at <= cutoff`.
2. Partition by the complete receipt identity. `ROW_NUMBER()` selects the earliest `ingested_at`, with `message_id` breaking ties. A trigger rejects conflicting business payloads before they can be silently deduplicated.
3. Sum clean receipts at the complete PO-line grain: source system, company, PO, line.
4. Left join those totals to order lines using all four fields. In this controlled dataset, absent totals mean zero **known** receipts.
5. Calculate `max(ordered - received, 0)` and apply the due-date rule. The correct overdue total is **40 pcs**.

**See the two failures.** Counting raw messages double-counts the repeated DK01/R1 receipt: received quantity becomes 100, hiding all 40 overdue pieces on that line. Deduplicating correctly but dropping company from the join gives both companies 90 received pieces: DK's 60 plus DE's 30. The erroneous overdue total becomes 10 pieces. Neither error is solved by adding a dashboard.

**Separate missing activity from missing evidence.** The runner uses a successful synchronization checkpoint, independently of receipt count. An empty set can have a fresh checkpoint or a stale one; no checkpoint means unknown. Fresh synchronization is evidence about pipeline health, not proof that every physical receipt was recorded promptly or that every business event is complete. Consumers must assess completeness and health before acting on the backlog. The result view intentionally reports a calculation over known data and does not suppress stale results automatically.

**Try the late arrival.** The isolated final scenario adds DK01/R4: 40 pieces physically received on Dec 5, but ingested at noon on Dec 6. The 09:00 view still reports 40 outstanding and overdue. At 13:00 it includes R4 and reports zero. The first answer describes what was known at 09:00, not an omniscient reconstruction of physical inventory. This illustrates why business time and knowledge time both matter.

**Connect the example to an Azure and .NET implementation.** A .NET integration worker could receive ERP messages and preserve source keys and timestamps; Logistics could own its published receipt interface; Procurement could own the downstream query. Shared deployment templates, identity, checks, and monitoring would make these responsibilities practical. The T-SQL file shows the query translation only. The lab neither chooses an Azure messaging service nor implements cloud infrastructure. A real ingestion layer also needs a concurrency-safe idempotency strategy; the SQLite trigger is sufficient for this single-connection demonstration, not a production ingestion blueprint.

**Keep the boundaries explicit.** Orders, quantities, and due dates are a fixed snapshot at the initial cutoff; changing the cutoff does not reconstruct historical order amendments. Corrections, reversals, cancellations, unit conversions, overreceipt handling, monetary values, and source reconciliation are outside scope. Clipping outstanding quantity at zero does not validate overreceipts: a production product should expose such anomalies separately. Source completeness, access security, reliability, and ongoing ownership are necessary beyond these views.
