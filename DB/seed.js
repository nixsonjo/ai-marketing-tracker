require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const { Pool } = require('pg');
const {
  TEAM_MEMBERS,
  SECTIONS,
  MASTER_VALUES,
  TASKS,
  ROADMAP_ITEMS,
} = require('./seed-data');

const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

async function seed() {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // ------------------------------------------------------------------
    // Guard: skip everything if team_members is already populated.
    // ------------------------------------------------------------------
    const { rows: [{ count }] } = await client.query(
      'SELECT COUNT(*)::int AS count FROM team_members'
    );
    if (count > 0) {
      console.log(`ℹ️  Database already seeded (${count} team members found). Skipping.`);
      await client.query('ROLLBACK');
      return;
    }

    // ------------------------------------------------------------------
    // 1. MASTER VALUES
    // Schema already has a UNIQUE(group_key, value) constraint.
    // ------------------------------------------------------------------
    for (const mv of MASTER_VALUES) {
      await client.query(
        `INSERT INTO master_values (group_key, value, sort_order)
         VALUES ($1, $2, $3)
         ON CONFLICT (group_key, value) DO NOTHING`,
        [mv.group_key, mv.value, mv.sort_order]
      );
    }
    console.log(`  ✔  master_values   — ${MASTER_VALUES.length} rows`);

    // ------------------------------------------------------------------
    // 2. SECTIONS
    // Schema has UNIQUE(slug).
    // ------------------------------------------------------------------
    for (const sec of SECTIONS) {
      await client.query(
        `INSERT INTO sections (slug, name, color, bg_color, icon, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (slug) DO NOTHING`,
        [sec.slug, sec.name, sec.color, sec.bg_color, sec.icon, sec.sort_order]
      );
    }
    // Build slug → id map for use in tasks and roadmap inserts.
    const { rows: sectionRows } = await client.query(
      'SELECT id, slug FROM sections'
    );
    const sectionId = {};
    sectionRows.forEach(r => { sectionId[r.slug] = r.id; });
    console.log(`  ✔  sections        — ${SECTIONS.length} rows`);

    // ------------------------------------------------------------------
    // 3. TEAM MEMBERS
    // No unique constraint beyond email (all null here), so use
    // WHERE NOT EXISTS on full_name as natural duplicate guard.
    // Collect inserted IDs in array order so owner_idx resolves correctly.
    // ------------------------------------------------------------------
    const memberIds = [];
    for (const m of TEAM_MEMBERS) {
      const { rows } = await client.query(
        `WITH ins AS (
           INSERT INTO team_members (full_name, initials, avatar_color, avatar_bg)
           SELECT $1, $2, $3, $4
           WHERE NOT EXISTS (
             SELECT 1 FROM team_members WHERE full_name = $1
           )
           RETURNING id
         )
         SELECT id FROM ins
         UNION ALL
         SELECT id FROM team_members WHERE full_name = $1
         LIMIT 1`,
        [m.full_name, m.initials, m.avatar_color, m.avatar_bg]
      );
      memberIds.push(rows[0].id);
    }
    console.log(`  ✔  team_members    — ${TEAM_MEMBERS.length} rows`);

    // ------------------------------------------------------------------
    // 4. TASKS
    // No unique constraint on tasks; use WHERE NOT EXISTS on
    // (section_id, sno) as the natural duplicate-check key.
    // ------------------------------------------------------------------
    let taskCount = 0;
    for (const t of TASKS) {
      const secId   = sectionId[t.section_slug];
      const ownerId = memberIds[t.owner_idx];

      await client.query(
        `INSERT INTO tasks
           (section_id, sno, topic, status, file_type, month_year,
            initiated_on, published_on, owner_id)
         SELECT $1, $2, $3, $4, $5, $6, $7, $8, $9
         WHERE NOT EXISTS (
           SELECT 1 FROM tasks WHERE section_id = $1 AND sno = $2
         )`,
        [
          secId,
          t.sno,
          t.topic,
          t.status,
          t.file_type   || null,
          t.month_year  || null,
          t.initiated_on  ? t.initiated_on  : null,
          t.published_on  ? t.published_on  : null,
          ownerId,
        ]
      );
      taskCount++;
    }
    console.log(`  ✔  tasks           — ${taskCount} rows`);

    // ------------------------------------------------------------------
    // 5. ROADMAP ITEMS
    // Use WHERE NOT EXISTS on (section_id, title) as duplicate guard.
    // ------------------------------------------------------------------
    let roadmapCount = 0;
    for (const r of ROADMAP_ITEMS) {
      const secId = sectionId[r.section_slug];

      await client.query(
        `INSERT INTO roadmap_items
           (title, section_id, month_year, status, sort_order)
         SELECT $1, $2, $3, $4, $5
         WHERE NOT EXISTS (
           SELECT 1 FROM roadmap_items WHERE section_id = $2 AND title = $1
         )`,
        [r.title, secId, r.month_year, r.status, r.sort_order]
      );
      roadmapCount++;
    }
    console.log(`  ✔  roadmap_items   — ${roadmapCount} rows`);

    // ------------------------------------------------------------------
    await client.query('COMMIT');
    console.log('\n✅  Seed complete.\n');

  } catch (err) {
    await client.query('ROLLBACK');
    console.error('\n❌  Seed failed — transaction rolled back.');
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
