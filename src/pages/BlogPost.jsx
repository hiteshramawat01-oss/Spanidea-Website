import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-20 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold mb-4" style={{ color: '#050a44' }}>Post Not Found</h1>
        <Link to="/blog" className="btn-primary mt-4">Back to Blog</Link>
      </div>
    );
  }

  // Get related posts (excluding current)
  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero */}
      <div className="page-hero relative overflow-hidden">
        {post.image && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${post.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.15,
            }}
          />
        )}
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-white" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', color: 'white' }}>
            {post.title}
          </h1>
          <p className="text-blue-200 mt-2">{post.date}</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-blue-600">Blog</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium line-clamp-1">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* Main content */}
          <article className="lg:col-span-2">
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="w-full rounded-xl mb-8 object-cover"
                style={{ maxHeight: '400px' }}
                loading="lazy"
              />
            )}
            <div
              className="wp-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap items-center gap-4">
              <span className="text-sm font-semibold text-gray-700">Share this article:</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 448 512">
                  <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-base font-bold mb-5" style={{ color: '#050a44' }}>More Articles</h3>
              <div className="space-y-5">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    to={`/blog/${p.slug}`}
                    className="group flex gap-3 items-start"
                  >
                    {p.image && (
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-16 h-16 object-cover rounded-lg shrink-0"
                        loading="lazy"
                      />
                    )}
                    <div>
                      <p className="text-xs text-gray-400 mb-1">{p.date}</p>
                      <h4 className="text-sm font-semibold text-gray-800 leading-snug group-hover:text-blue-700 transition-colors line-clamp-3">
                        {p.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-xl text-white" style={{ background: 'linear-gradient(135deg, #050a44, #0a22c0)' }}>
                <h4 className="font-bold mb-2">Talk to Our Experts</h4>
                <p className="text-sm text-blue-100 mb-4">
                  Ready to apply these insights to your business? Let's connect.
                </p>
                <Link to="/contact" className="btn-outline-white text-sm">
                  Contact Us →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
