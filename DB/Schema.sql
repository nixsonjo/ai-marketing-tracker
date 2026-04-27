-- =============================================================
-- AI Adoption Marketing Tracker — PostgreSQL Schema
-- Database: MockDB
-- =============================================================

-- ---------------------------------------------------------------
-- team_members
-- People who own and execute marketing tasks.
-- ---------------------------------------------------------------

CREATE TABLE IF NOT EXISTS team_members (
    id           SERIAL PRIMARY KEY,
    full_name    TEXT NOT NULL,
    initials     TEXT NOT NULL,              -- e.g. "SM"
    email        TEXT UNIQUE,
    avatar_color TEXT,                       -- hex foreground colour
    avatar_bg    TEXT,                       -- hex background colour
    is_active    BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP NOT NULL DEFAULT NOW()
);


-- ---------------------------------------------------------------
-- sections
-- Top-level workstreams (Campaigns, Content, Copilot, etc.).
-- Admin-renameable; slug is the stable foreign key.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS sections (
    id          SERIAL PRIMARY KEY,
    slug        TEXT        NOT NULL UNIQUE,    -- e.g. 'campaigns', 'adhoc'
    name        TEXT        NOT NULL,           -- display label, admin-renameable
    color       TEXT        NOT NULL,           -- hex accent colour
    bg_color    TEXT        NOT NULL,           -- hex light background colour
    icon        TEXT,                           -- emoji or icon identifier
    sort_order  INTEGER     NOT NULL DEFAULT 0,
    created_at  TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP   NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------
-- tasks
-- Individual marketing deliverables within a section.
-- Core entity of the tracker.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tasks (
    id             SERIAL PRIMARY KEY,
    section_id     INTEGER     NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
    sno            INTEGER     NOT NULL,        -- display sequence number within section
    topic          TEXT        NOT NULL,
    status         TEXT        NOT NULL DEFAULT 'Pending', -- Completed | Pending | In Progress
    file_type      TEXT,                        -- content | artwork | content&artwork
    month_year     TEXT,                        -- 'YYYY-MM', null if unscheduled
    initiated_on   DATE,
    published_on   DATE,
    owner_id       INTEGER     REFERENCES team_members(id) ON DELETE SET NULL,
    owner_name_raw TEXT,                        -- free-text fallback when owner_id is null
    uploaded_file  TEXT,                        -- filename of attached document
    notes          TEXT,
    created_at     TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMP   NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------
-- roadmap_items
-- Forward-looking planned activities mapped to a calendar month.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS roadmap_items (
    id          SERIAL PRIMARY KEY,
    title       TEXT        NOT NULL,
    section_id  INTEGER     NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
    month_year  TEXT        NOT NULL,           -- 'Mon YYYY', e.g. 'May 2025'
    status      TEXT        NOT NULL DEFAULT 'Planned', -- Planned | In Progress | Completed
    sort_order  INTEGER     NOT NULL DEFAULT 0,
    created_at  TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP   NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------
-- master_values
-- Admin-configurable lookup lists (file types, task statuses).
-- Each row is one selectable value under a named group.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS master_values (
    id          SERIAL PRIMARY KEY,
    group_key   TEXT        NOT NULL,           -- 'fileTypes' | 'statuses'
    value       TEXT        NOT NULL,
    sort_order  INTEGER     NOT NULL DEFAULT 0,
    created_at  TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP   NOT NULL DEFAULT NOW(),
    UNIQUE (group_key, value)
);

-- ---------------------------------------------------------------
-- activity_log
-- Immutable audit trail of every create / update / delete action.
-- payload stores a before/after diff or full record snapshot.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS activity_log (
    id          SERIAL PRIMARY KEY,
    actor_id    INTEGER     REFERENCES team_members(id) ON DELETE SET NULL,
    actor_name  TEXT,                           -- snapshot in case member is later deleted
    action      TEXT        NOT NULL,           -- 'create' | 'update' | 'delete'
    entity_type TEXT        NOT NULL,           -- 'task' | 'roadmap_item' | 'section' | 'master_value'
    entity_id   INTEGER,
    payload     JSONB,
    created_at  TIMESTAMP   NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------
-- ai_adoption_metrics
-- Monthly snapshots of AI tool usage across the organisation.
-- One row per tool per reporting period.
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ai_adoption_metrics (
    id              SERIAL PRIMARY KEY,
    period          TEXT        NOT NULL,       -- 'YYYY-MM'
    tool_name       TEXT        NOT NULL,       -- e.g. 'Microsoft Copilot', 'ChatGPT'
    active_users    INTEGER     NOT NULL DEFAULT 0,
    total_sessions  INTEGER     NOT NULL DEFAULT 0,
    tasks_completed INTEGER     NOT NULL DEFAULT 0,
    adoption_pct    NUMERIC(5,2),              -- % of target audience actively using the tool
    notes           TEXT,
    created_at      TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP   NOT NULL DEFAULT NOW(),
    UNIQUE (period, tool_name)
);

-- =============================================================
-- Indexes
-- =============================================================
CREATE INDEX IF NOT EXISTS idx_tasks_section      ON tasks(section_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status       ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_month_year   ON tasks(month_year);
CREATE INDEX IF NOT EXISTS idx_tasks_owner        ON tasks(owner_id);
CREATE INDEX IF NOT EXISTS idx_roadmap_section    ON roadmap_items(section_id);
CREATE INDEX IF NOT EXISTS idx_roadmap_month_year ON roadmap_items(month_year);
CREATE INDEX IF NOT EXISTS idx_activity_entity    ON activity_log(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_activity_actor     ON activity_log(actor_id);
CREATE INDEX IF NOT EXISTS idx_metrics_period     ON ai_adoption_metrics(period);
CREATE INDEX IF NOT EXISTS idx_master_group       ON master_values(group_key);

-- =============================================================
-- Seed: master_values  (mirrors MASTER in data.js)
-- =============================================================
INSERT INTO master_values (group_key, value, sort_order) VALUES
    ('fileTypes', 'content',         0),
    ('fileTypes', 'artwork',         1),
    ('fileTypes', 'content&artwork', 2),
    ('statuses',  'Completed',       0),
    ('statuses',  'Pending',         1),
    ('statuses',  'In Progress',     2)
ON CONFLICT (group_key, value) DO NOTHING;

-- =============================================================
-- Seed: sections  (mirrors SECTIONS in data.js)
-- =============================================================
INSERT INTO sections (slug, name, color, bg_color, icon, sort_order) VALUES
    ('campaigns', 'Campaigns & E-shots',  '#185FA5', '#E6F1FB', '📣', 0),
    ('content',   'Content & Collateral', '#3B6D11', '#EAF3DE', '📄', 1),
    ('copilot',   'Copilot Education',    '#854F0B', '#FAEEDA', '🤖', 2),
    ('dubai',     'Dubai AI Week',        '#993556', '#FBEAF0', '🌟', 3),
    ('adhoc',     'Adhoc Activities',     '#534AB7', '#EEEDFE', '⚡', 4)
ON CONFLICT (slug) DO NOTHING;
