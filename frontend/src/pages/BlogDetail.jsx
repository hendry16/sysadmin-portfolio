import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(setPost)
      .catch(() => setError(true));
  }, [slug]);

  if (error) return <p className="text-tn-muted">Artikel tidak ditemukan. <Link to="/blog" className="text-tn-blue underline">Kembali</Link></p>;
  if (!post) return <p className="font-mono text-sm text-tn-dim">Loading...</p>;

  return (
    <article className="max-w-3xl">
      <Link to="/blog" className="font-mono text-xs text-tn-blue hover:underline mb-6 inline-block">
        ← cd /blog
      </Link>
      <div className="mb-3">
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-tn-card border border-tn-border text-tn-green">
          {post.category}
        </span>
      </div>
      <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">{post.title}</h1>
      <p className="font-mono text-xs text-tn-dim mb-8">
        {new Date(post.created_at).toLocaleDateString('id-ID')}
      </p>
      <div className="bg-tn-card border border-tn-border rounded-lg p-6 whitespace-pre-wrap leading-relaxed text-tn-text">
        {post.content}
      </div>
    </article>
  );
}
