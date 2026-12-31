const pool = require('./db');

const makeSlug = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');

const routes = [
  {
    method: 'GET',
    path: '/api/health',
    handler: async () => {
      await pool.query('SELECT 1');
      return { status: 'ok', service: 'blog-api' };
    },
  },
  {
    method: 'GET',
    path: '/api/posts',
    handler: async () => {
      const { rows } = await pool.query(
        'SELECT id, title, slug, category, created_at, updated_at FROM posts ORDER BY created_at DESC'
      );
      return rows;
    },
  },
  {
    method: 'GET',
    path: '/api/posts/{slug}',
    handler: async (request, h) => {
      const { rows } = await pool.query('SELECT * FROM posts WHERE slug = $1', [
        request.params.slug,
      ]);
      if (rows.length === 0) return h.response({ error: 'Post not found' }).code(404);
      return rows[0];
    },
  },
  {
    method: 'POST',
    path: '/api/posts',
    handler: async (request, h) => {
      const { title, category = 'Linux', content } = request.payload || {};
      if (!title || !content) {
        return h.response({ error: 'title dan content wajib diisi' }).code(400);
      }
      const slug = `${makeSlug(title)}-${Date.now().toString().slice(-4)}`;
      const { rows } = await pool.query(
        'INSERT INTO posts (title, slug, category, content) VALUES ($1, $2, $3, $4) RETURNING *',
        [title, slug, category, content]
      );
      return h.response(rows[0]).code(201);
    },
  },
  {
    method: 'PUT',
    path: '/api/posts/{id}',
    handler: async (request, h) => {
      const { title, category, content } = request.payload || {};
      const { rows } = await pool.query(
        `UPDATE posts
         SET title = COALESCE($1, title),
             category = COALESCE($2, category),
             content = COALESCE($3, content),
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $4
         RETURNING *`,
        [title, category, content, request.params.id]
      );
      if (rows.length === 0) return h.response({ error: 'Post not found' }).code(404);
      return rows[0];
    },
  },
  {
    method: 'DELETE',
    path: '/api/posts/{id}',
    handler: async (request, h) => {
      const { rowCount } = await pool.query('DELETE FROM posts WHERE id = $1', [
        request.params.id,
      ]);
      if (rowCount === 0) return h.response({ error: 'Post not found' }).code(404);
      return { message: 'Post deleted' };
    },
  },
];

module.exports = routes;
