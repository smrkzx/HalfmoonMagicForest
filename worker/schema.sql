-- Halfmoon Magic Forest booking requests
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  date_key TEXT,              -- calendar key such as "Jan 15–16" or "Mar 5"; NULL when the date was typed freely
  date_text TEXT NOT NULL,    -- the date as the customer wrote or picked it
  zone TEXT NOT NULL,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  guests TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  lang TEXT NOT NULL DEFAULT 'en',
  status TEXT NOT NULL DEFAULT 'pending',   -- pending | confirmed | rejected
  source TEXT NOT NULL DEFAULT 'web',       -- web | staff
  ip_hash TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS bookings_date ON bookings (date_key, status);
CREATE TABLE IF NOT EXISTS hits (ip_hash TEXT NOT NULL, kind TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS hits_lookup ON hits (kind, ip_hash, at);
