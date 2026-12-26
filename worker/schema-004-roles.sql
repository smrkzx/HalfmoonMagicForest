-- Admin role for customer accounts (run once, after schema-003-profiles.sql)
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT '';
