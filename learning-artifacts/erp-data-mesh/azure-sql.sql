-- SYNTHETIC TEACHING LAB. Translation for Azure SQL / T-SQL.
-- NOT EXECUTED OR VALIDATED AGAINST SQL SERVER. No cloud deployment was made.
-- Run only in an empty scratch database with a client that understands GO.
-- No DROP statements: an existing mesh_lab schema intentionally causes failure.
-- All datetime2 values represent UTC. Orders remain a fixed snapshot.
CREATE SCHEMA mesh_lab;
GO

CREATE TABLE mesh_lab.lab_context (
    singleton int PRIMARY KEY CHECK (singleton = 1),
    cutoff datetime2(0) NOT NULL
);
INSERT INTO mesh_lab.lab_context VALUES (1, '2026-12-06T09:00:00');

CREATE TABLE mesh_lab.source_order_lines (
    source_system varchar(20) NOT NULL,
    company varchar(20) NOT NULL,
    purchase_order varchar(30) NOT NULL,
    line int NOT NULL,
    item varchar(30) NOT NULL,
    ordered_qty int NOT NULL CHECK (ordered_qty > 0),
    uom varchar(10) NOT NULL CHECK (uom = 'pcs'),
    due_date date NOT NULL,
    PRIMARY KEY (source_system, company, purchase_order, line)
);
INSERT INTO mesh_lab.source_order_lines VALUES
    ('ERP1', 'DK01', 'PO100', 10, 'MIC', 100, 'pcs', '2026-12-04'),
    ('ERP1', 'DK01', 'PO100', 20, 'BAT',  50, 'pcs', '2026-12-07'),
    ('ERP1', 'DK01', 'PO200', 10, 'CASE', 80, 'pcs', '2026-12-03'),
    ('ERP1', 'DE01', 'PO100', 10, 'MIC',  30, 'pcs', '2026-12-04');

CREATE TABLE mesh_lab.raw_receipt_messages (
    message_id int PRIMARY KEY,
    source_system varchar(20) NOT NULL,
    company varchar(20) NOT NULL,
    receipt_event_id varchar(30) NOT NULL,
    purchase_order varchar(30) NOT NULL,
    line int NOT NULL,
    receipt_qty int NOT NULL CHECK (receipt_qty > 0),
    uom varchar(10) NOT NULL CHECK (uom = 'pcs'),
    occurred_at datetime2(0) NOT NULL,
    ingested_at datetime2(0) NOT NULL
);
GO

-- The ingestion interface is INSERT-only. Checks multirow INSERTs too.
CREATE TRIGGER mesh_lab.reject_receipt_payload_conflict
ON mesh_lab.raw_receipt_messages
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    IF EXISTS (
        SELECT 1 FROM inserted i
        JOIN mesh_lab.raw_receipt_messages r
          ON r.source_system = i.source_system AND r.company = i.company
         AND r.receipt_event_id = i.receipt_event_id
        WHERE r.purchase_order <> i.purchase_order OR r.line <> i.line
           OR r.receipt_qty <> i.receipt_qty OR r.uom <> i.uom
           OR r.occurred_at <> i.occurred_at
    )
    BEGIN
        THROW 50001, 'Conflicting payload for immutable receipt event', 1;
    END;
END;
GO

INSERT INTO mesh_lab.raw_receipt_messages VALUES
    (1, 'ERP1', 'DK01', 'R1', 'PO100', 10, 40, 'pcs', '2026-12-02T10:00:00', '2026-12-02T10:05:00'),
    (2, 'ERP1', 'DK01', 'R1', 'PO100', 10, 40, 'pcs', '2026-12-02T10:00:00', '2026-12-03T08:00:00'),
    (3, 'ERP1', 'DK01', 'R2', 'PO100', 10, 20, 'pcs', '2026-12-04T08:00:00', '2026-12-04T08:05:00'),
    (4, 'ERP1', 'DK01', 'R3', 'PO200', 10, 80, 'pcs', '2026-12-03T11:00:00', '2026-12-03T11:05:00'),
    (5, 'ERP1', 'DE01', 'R1', 'PO100', 10, 30, 'pcs', '2026-12-04T09:00:00', '2026-12-04T09:05:00');

CREATE TABLE mesh_lab.logistics_sync_status (
    source_system varchar(20) NOT NULL,
    company varchar(20) NOT NULL,
    last_successful_sync_at datetime2(0) NOT NULL,
    PRIMARY KEY (source_system, company)
);
INSERT INTO mesh_lab.logistics_sync_status VALUES
    ('ERP1', 'DK01', '2026-12-06T08:55:00'),
    ('ERP1', 'DE01', '2026-12-06T08:55:00');
GO

CREATE VIEW mesh_lab.procurement_order_lines_v1 AS
SELECT source_system, company, purchase_order, line,
       item, ordered_qty, uom, due_date
FROM mesh_lab.source_order_lines;
GO

CREATE VIEW mesh_lab.logistics_receipts_v1 AS
WITH ranked AS (
    SELECT r.*,
           ROW_NUMBER() OVER (
               PARTITION BY source_system, company, receipt_event_id
               ORDER BY ingested_at, message_id
           ) AS arrival_rank
    FROM mesh_lab.raw_receipt_messages r
    CROSS JOIN mesh_lab.lab_context c
    WHERE r.occurred_at <= c.cutoff AND r.ingested_at <= c.cutoff
)
SELECT source_system, company, receipt_event_id, purchase_order, line,
       receipt_qty, uom, occurred_at, ingested_at
FROM ranked WHERE arrival_rank = 1;
GO

CREATE VIEW mesh_lab.procurement_backlog_v1 AS
WITH receipt_totals AS (
    SELECT source_system, company, purchase_order, line,
           SUM(receipt_qty) AS received_qty
    FROM mesh_lab.logistics_receipts_v1
    GROUP BY source_system, company, purchase_order, line
), balances AS (
    SELECT o.*, COALESCE(r.received_qty, 0) AS received_qty,
           CASE WHEN o.ordered_qty > COALESCE(r.received_qty, 0)
                THEN o.ordered_qty - COALESCE(r.received_qty, 0)
                ELSE 0 END AS outstanding_qty,
           c.cutoff
    FROM mesh_lab.procurement_order_lines_v1 o
    LEFT JOIN receipt_totals r
      ON r.source_system = o.source_system AND r.company = o.company
     AND r.purchase_order = o.purchase_order AND r.line = o.line
    CROSS JOIN mesh_lab.lab_context c
)
SELECT *, CASE WHEN due_date < CAST(cutoff AS date) AND outstanding_qty > 0
               THEN outstanding_qty ELSE 0 END AS overdue_qty
FROM balances;
GO

-- Correct result: received 60/0/80/30, outstanding 40/50/0/0, overdue 40.
SELECT company, purchase_order, line, ordered_qty, received_qty,
       outstanding_qty, overdue_qty
FROM mesh_lab.procurement_backlog_v1
ORDER BY CASE company WHEN 'DK01' THEN 0 ELSE 1 END, purchase_order, line;

-- WRONG 1: the raw replay makes DK01/PO100/10 appear to have received 100.
SELECT o.company, o.purchase_order, o.line,
       COALESCE(SUM(r.receipt_qty), 0) AS wrong_received_qty
FROM mesh_lab.procurement_order_lines_v1 o
CROSS JOIN mesh_lab.lab_context c
LEFT JOIN mesh_lab.raw_receipt_messages r
  ON r.source_system = o.source_system AND r.company = o.company
 AND r.purchase_order = o.purchase_order AND r.line = o.line
 AND r.occurred_at <= c.cutoff AND r.ingested_at <= c.cutoff
GROUP BY o.company, o.purchase_order, o.line;

-- WRONG 2: omitting company yields received=90 for both PO100/10 lines.
SELECT o.company, o.purchase_order, o.line,
       COALESCE(SUM(r.receipt_qty), 0) AS wrong_received_qty
FROM mesh_lab.procurement_order_lines_v1 o
LEFT JOIN mesh_lab.logistics_receipts_v1 r
  ON r.source_system = o.source_system
 AND r.purchase_order = o.purchase_order AND r.line = o.line
GROUP BY o.company, o.purchase_order, o.line;

-- Freshness is separate evidence, not MAX(occurred_at) or receipt count.
SELECT s.company, s.last_successful_sync_at,
       CASE WHEN s.last_successful_sync_at > c.cutoff THEN 'UNKNOWN'
            WHEN s.last_successful_sync_at >= DATEADD(minute, -15, c.cutoff)
            THEN 'FRESH' ELSE 'STALE' END AS freshness
FROM mesh_lab.logistics_sync_status s CROSS JOIN mesh_lab.lab_context c;

-- OPTIONAL late-arrival experiment. Uncomment in your scratch database.
/*
INSERT INTO mesh_lab.raw_receipt_messages VALUES
    (6, 'ERP1', 'DK01', 'R4', 'PO100', 10, 40, 'pcs',
     '2026-12-05T14:00:00', '2026-12-06T12:00:00');
SELECT * FROM mesh_lab.procurement_backlog_v1; -- 09:00 still excludes R4.
UPDATE mesh_lab.lab_context SET cutoff = '2026-12-06T13:00:00';
SELECT * FROM mesh_lab.procurement_backlog_v1; -- DK line now received=100.
*/
