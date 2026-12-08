-- Migration 0001_integrated_database.sql (Tanur Ops D1 Schema)
CREATE TABLE IF NOT EXISTS app_state_rooms (
  room_id TEXT PRIMARY KEY,
  payload TEXT NOT NULL,
  revision INTEGER DEFAULT 1,
  updated_at INTEGER
);

CREATE TABLE IF NOT EXISTS departure_batches (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  departure_date TEXT,
  airline TEXT,
  return_airline TEXT,
  hotel_madinah TEXT,
  hotel_makkah TEXT,
  updated_at INTEGER
);

CREATE TABLE IF NOT EXISTS pilgrims (
  id TEXT PRIMARY KEY,
  batch_id TEXT NOT NULL,
  no_urut INTEGER,
  md TEXT,
  nama TEXT NOT NULL,
  paket TEXT,
  gender TEXT,
  tempat_lahir TEXT,
  tgl_lahir TEXT,
  paspor TEXT,
  issue_office TEXT,
  issue_date TEXT,
  expired TEXT,
  status_keluarga TEXT,
  hadir INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS baggage_scans (
  id TEXT PRIMARY KEY,
  batch_id TEXT NOT NULL,
  tag_id TEXT NOT NULL,
  pilgrim_name TEXT,
  phase TEXT,
  location TEXT,
  scanned_at TEXT
);
