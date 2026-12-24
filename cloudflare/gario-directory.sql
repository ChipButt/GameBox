CREATE TABLE IF NOT EXISTS gario_waiting_rooms (
 code TEXT PRIMARY KEY,
 host_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 host_hash TEXT NOT NULL UNIQUE,
 mode TEXT NOT NULL CHECK(mode IN ('local','online')),
 network_hash TEXT,
 expires_at INTEGER NOT NULL,
 guest_id TEXT REFERENCES players(id) ON DELETE CASCADE,
 guest_hash TEXT,
 signal_key TEXT,
 guest_until INTEGER
);
CREATE INDEX IF NOT EXISTS gario_waiting_mode_expiry ON gario_waiting_rooms(mode, expires_at);
CREATE INDEX IF NOT EXISTS gario_waiting_host ON gario_waiting_rooms(host_id);
