-- Account deletion requests (run once, after schema-004-roles.sql)
ALTER TABLE users ADD COLUMN delete_requested_at TEXT NOT NULL DEFAULT '';
