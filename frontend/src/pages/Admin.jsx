import { useEffect, useState } from 'react';

export default function Admin() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: '', category: 'Linux', content: '' });
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');

  const loadPosts = () => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => setPosts(Array.isArray(data) ? data : []));
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId ? `/api/posts/${editingId}` : '/api/posts';
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus(editingId ? 'Artikel diperbarui.' : 'Artikel diterbitkan.');
      setForm({ title: '', category: 'Linux', content: '' });
      setEditingId(null);
      loadPosts();
    } else {
      setStatus('Gagal menyimpan artikel.');
    }
  };

  const handleEdit = async (slug) => {
    const res = await fetch(`/api/posts/${slug}`);
    const data = await res.json();
    setForm({ title: data.title, category: data.category, content: data.content });
    setEditingId(data.id);
    setStatus('');
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus artikel ini?')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    loadPosts();
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-mono text-sm text-tn-purple mb-4">
          <span className="text-tn-green">$</span> sudo vim /blog/new_post.md
        </h1>

        <form onSubmit={handleSubmit} className="bg-tn-card border border-tn-border rounded-lg p-5 space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Judul artikel..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="sm:col-span-2 bg-tn-bg border border-tn-border rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-tn-blue"
              required
            />
            <input
              type="text"
              placeholder="Kategori (Linux, Networking...)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="bg-tn-bg border border-tn-border rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-tn-blue"
            />
          </div>
          <textarea
            rows="6"
            placeholder="Tulis isi artikel / catatan lab di sini..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full bg-tn-bg border border-tn-border rounded px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-tn-blue"
            required
          />
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-4 py-2 rounded bg-tn-green text-tn-bg font-mono text-xs font-semibold hover:opacity-90"
            >
              {editingId ? 'Update Artikel' : 'Publish Artikel'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ title: '', category: 'Linux', content: '' });
                }}
                className="px-4 py-2 rounded border border-tn-border font-mono text-xs text-tn-muted"
              >
                Batal
              </button>
            )}
            {status && <span className="font-mono text-xs text-tn-green">{status}</span>}
          </div>
        </form>
      </div>

      <div>
        <h2 className="font-mono text-sm text-tn-purple mb-3">Daftar Artikel</h2>
        <div className="space-y-2">
          {posts.map((post) => (
            <div key={post.id} className="bg-tn-card border border-tn-border rounded px-4 py-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-white text-sm font-medium">{post.title}</p>
                <p className="font-mono text-xs text-tn-dim">{post.category}</p>
              </div>
              <div className="flex gap-2 font-mono text-xs">
                <button onClick={() => handleEdit(post.slug)} className="px-2.5 py-1 rounded bg-tn-bg text-tn-blue hover:opacity-80">
                  Edit
                </button>
                <button onClick={() => handleDelete(post.id)} className="px-2.5 py-1 rounded bg-tn-bg text-[#f7768e] hover:opacity-80">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
