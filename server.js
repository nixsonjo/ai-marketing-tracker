require('dotenv').config();

const express  = require('express');
const multer   = require('multer');
const path     = require('path');
const { Pool } = require('pg');

const app    = express();
const PUBLIC = path.join(__dirname, 'public');

// ---------------------------------------------------------------
// Database
// ---------------------------------------------------------------
const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

(async () => {
  try {
    const { rows } = await pool.query('SELECT current_database(), current_user');
    console.log('✅ DB connected:', rows[0]);
  } catch (err) {
    console.error('❌ DB connection failed:', err.message);
  }
})();

// ---------------------------------------------------------------
// File upload — memory storage, 20 MB cap
// ---------------------------------------------------------------
const upload = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 20 * 1024 * 1024 },
});

// ---------------------------------------------------------------
// API — upload a file, store BYTEA in task_files
// POST /api/upload   (multipart field name: "file")
// Returns: { id, filename, size }
// ---------------------------------------------------------------
app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file provided' });

  const { originalname, mimetype, buffer, size } = req.file;

  try {
    const { rows } = await pool.query(
      `INSERT INTO task_files (filename, mime_type, file_size, file_data)
       VALUES ($1, $2, $3, $4)
       RETURNING id, filename, file_size`,
      [originalname, mimetype, size, buffer]
    );
    res.json({ id: rows[0].id, filename: rows[0].filename, size: rows[0].file_size });
  } catch (err) {
    console.error('Upload error:', err.message);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// ---------------------------------------------------------------
// API — retrieve a file from task_files
// GET /api/files/:id              → inline (for preview)
// GET /api/files/:id?download=1   → attachment (for download)
// ---------------------------------------------------------------
app.get('/api/files/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });

  try {
    const { rows } = await pool.query(
      'SELECT filename, mime_type, file_data FROM task_files WHERE id = $1',
      [id]
    );
    if (!rows.length) return res.status(404).json({ error: 'File not found' });

    const { filename, mime_type, file_data } = rows[0];
    const disposition = req.query.download === '1'
      ? `attachment; filename="${encodeURIComponent(filename)}"`
      : `inline; filename="${encodeURIComponent(filename)}"`;

    res.set('Content-Type',        mime_type);
    res.set('Content-Disposition', disposition);
    res.set('Cache-Control',       'private, max-age=3600');
    res.send(file_data);
  } catch (err) {
    console.error('File retrieve error:', err.message);
    res.status(500).json({ error: 'Could not retrieve file' });
  }
});

// ---------------------------------------------------------------
// API — Task CRUD
// ---------------------------------------------------------------
app.use(express.json());

// POST /api/tasks — create a new task; returns { dbId }
app.post('/api/tasks', async (req, res) => {
  const { section_slug, sno, topic, status, file_type, month_year,
          initiated_on, published_on, owner_name_raw, file_id } = req.body;
  try {
    const { rows: [sec] } = await pool.query(
      'SELECT id FROM sections WHERE slug = $1', [section_slug]
    );
    if (!sec) return res.status(400).json({ error: `Unknown section: ${section_slug}` });

    const { rows: [task] } = await pool.query(
      `INSERT INTO tasks
         (section_id, sno, topic, status, file_type, month_year,
          initiated_on, published_on, owner_name_raw, file_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING id`,
      [
        sec.id, sno, topic, status,
        file_type    || null,
        month_year   || null,
        initiated_on || null,
        published_on || null,
        owner_name_raw || null,
        file_id      || null,
      ]
    );
    res.json({ dbId: task.id });
  } catch (err) {
    console.error('Task create error:', err.message);
    res.status(500).json({ error: 'Could not create task' });
  }
});

// PUT /api/tasks/:id — update an existing task by its DB id
app.put('/api/tasks/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });

  const { topic, status, file_type, month_year,
          initiated_on, published_on, owner_name_raw, file_id } = req.body;
  try {
    await pool.query(
      `UPDATE tasks
         SET topic=$1, status=$2, file_type=$3, month_year=$4,
             initiated_on=$5, published_on=$6, owner_name_raw=$7,
             file_id=$8, updated_at=NOW()
       WHERE id=$9`,
      [
        topic, status,
        file_type    || null,
        month_year   || null,
        initiated_on || null,
        published_on || null,
        owner_name_raw || null,
        file_id      || null,
        id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error('Task update error:', err.message);
    res.status(500).json({ error: 'Could not update task' });
  }
});

// DELETE /api/tasks/:id — delete a task by its DB id
app.delete('/api/tasks/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
  try {
    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    res.json({ ok: true });
  } catch (err) {
    console.error('Task delete error:', err.message);
    res.status(500).json({ error: 'Could not delete task' });
  }
});

// GET /api/tasks — return all tasks with section slug and attached file info
// Used by the frontend to hydrate in-memory state on page load
app.get('/api/tasks', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT t.id          AS db_id,
             s.slug        AS section_slug,
             t.sno,        t.topic,      t.status,
             t.file_type,  t.month_year,
             t.initiated_on::text  AS initiated_on,
             t.published_on::text  AS published_on,
             COALESCE(t.owner_name_raw, tm.full_name, '') AS owner_name_raw,
             t.file_id,    tf.filename
      FROM   tasks t
      JOIN   sections s       ON s.id   = t.section_id
      LEFT   JOIN team_members tm ON tm.id  = t.owner_id
      LEFT   JOIN task_files tf   ON tf.id  = t.file_id
      ORDER  BY s.slug, t.sno
    `);
    res.json(rows.map(r => ({
      dbId:         r.db_id,
      sectionSlug:  r.section_slug,
      sno:          r.sno,
      topic:        r.topic,
      status:       r.status,
      fileType:     r.file_type     || '',
      monthYear:    r.month_year    || '',
      initiatedOn:  r.initiated_on  || '',
      publishedOn:  r.published_on  || '',
      ownerNameRaw: r.owner_name_raw || '',
      fileId:       r.file_id       || null,
      uploadedFile: r.filename      || null,
    })));
  } catch (err) {
    console.error('Tasks list error:', err.message);
    res.status(500).json({ error: 'Could not fetch tasks' });
  }
});

// ---------------------------------------------------------------
// Static files — serve public/ with no caching
// ---------------------------------------------------------------
app.use(express.static(PUBLIC, {
  etag:         false,
  lastModified: false,
  setHeaders:   (res) => res.set('Cache-Control', 'no-cache'),
}));

// SPA fallback — unknown routes → index.html (Express 5 wildcard syntax)
app.get(/.*/, (_req, res) => res.sendFile(path.join(PUBLIC, 'index.html')));

// ---------------------------------------------------------------
// Start — try preferred port, fall back automatically
// ---------------------------------------------------------------
const PREFERRED = parseInt(process.env.PORT) || 3000;

/*function tryListen(port) {
  const server = app.listen(port, () => {
    const addr = `http://localhost:${port}`;
    console.log('\n  ✦  AI Adoption Marketing Tracker');
    console.log(`  →  ${addr}`);
    console.log('\n  Press Ctrl+C to stop\n');

    const open = process.platform === 'win32' ? 'start' :
                 process.platform === 'darwin' ? 'open' : 'xdg-open';
    require('child_process').exec(`${open} ${addr}`, () => {});
  });

  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`  Port ${port} in use, trying ${port + 1}...`);
      server.close(() => tryListen(port + 1));
    } else {
      console.error(err);
    }
  });
}*/

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

//tryListen(PREFERRED);
