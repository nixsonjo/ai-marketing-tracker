-- =============================================================
-- Migration: add task_files table
-- Run once against MockDB after Schema.sql has been applied.
-- =============================================================

-- ---------------------------------------------------------------
-- task_files
-- Stores the raw binary content of files attached to tasks.
-- The tasks table carries a file_id (TEXT) column pointing here.
-- Deliberately decoupled from tasks so files survive task edits.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS task_files (
    id           SERIAL PRIMARY KEY,
    filename     TEXT        NOT NULL,
    mime_type    TEXT        NOT NULL DEFAULT 'application/octet-stream',
    file_size    INTEGER,                       -- bytes
    file_data    BYTEA       NOT NULL,
    uploaded_at  TIMESTAMP   NOT NULL DEFAULT NOW()
);

-- Fast lookup by id is covered by the PRIMARY KEY index.
-- No additional indexes needed for this access pattern.

-- ---------------------------------------------------------------
-- Add file_id column to tasks (nullable — existing rows have none)
-- ---------------------------------------------------------------
ALTER TABLE tasks
    ADD COLUMN IF NOT EXISTS file_id INTEGER REFERENCES task_files(id) ON DELETE SET NULL;
