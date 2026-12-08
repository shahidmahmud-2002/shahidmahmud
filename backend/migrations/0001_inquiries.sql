CREATE TABLE inquiries (
  id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL,
  details TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  retry_at INTEGER NOT NULL DEFAULT 0,
  notified_at INTEGER
);
CREATE INDEX inbox_order ON inquiries(created_at DESC, id DESC);
CREATE INDEX notification_queue ON inquiries(retry_at) WHERE notified_at IS NULL;
