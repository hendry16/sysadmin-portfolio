import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="font-mono text-sm text-tn-dim">Loading /api/posts...</p>;

  return (
    <div>
      <h1 className="font-mono text-sm text-tn-purple mb-6">
        <span className="text-tn-green">$</span> ls -la /blog
      </h1>

      {posts.length === 0 ? (
        <p className="text-tn-muted text-sm">Belum ada artikel. Tambah lewat halaman <Link to="/admin" className="text-tn-blue underline">~/admin</Link>.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="bg-tn-card border border-tn-border rounded-lg p-5 hover:border-tn-blue transition-colors"
            >
              <span className="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-tn-bg text-tn-green mb-3">
                {post.category}
              </span>
              <h2 className="text-white font-semibold mb-2">{post.title}</h2>
              <p className="font-mono text-xs text-tn-dim">
                {new Date(post.created_at).toLocaleDateString('id-ID')}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
