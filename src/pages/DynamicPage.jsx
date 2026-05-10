import { useParams, useLocation, Link } from 'react-router-dom';
import { pages } from '../data/pages';

function stripDuplicateHero(html) {
  // WordPress often repeats the h1+p+img header 2-3x — keep only last occurrence
  // Strategy: if the same h1 appears more than once, strip all but the last
  const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/s);
  if (!h1Match) return html;

  const h1Content = h1Match[1];
  const parts = html.split(/<h1[^>]*>.*?<\/h1>/s);

  if (parts.length <= 2) return html;

  // More than 2 parts means h1 appears 2+ times — collapse to last block
  const lastH1Index = html.lastIndexOf('<h1');
  return html.slice(lastH1Index);
}

function extractPageHero(html) {
  // Extract h1/h2 title and first <p> as subtitle for the hero banner
  const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s);
  const h2 = html.match(/<h2[^>]*>(.*?)<\/h2>/s);
  const firstP = html.match(/<p[^>]*>(.*?)<\/p>/s);
  const firstImg = html.match(/src="(https:\/\/spanidea\.com\/wp-content\/uploads\/[^"]+)"/);

  const title = h1 ? h1[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>') : '';
  const subtitle = firstP ? firstP[1].replace(/<[^>]+>/g, '').trim() : '';
  const bannerImg = firstImg ? firstImg[1] : null;

  return { title, subtitle, bannerImg };
}

function cleanBodyContent(html) {
  // Remove the leading duplicate hero block(s) - keep the main body content
  // Strip style, script tags
  let clean = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  clean = clean.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

  // Remove redundant duplicate h1+img blocks at the start
  // Find where the "real" content begins (after the 2nd h1 occurrence or after first major img)
  const h1Positions = [];
  let pos = 0;
  while ((pos = clean.indexOf('<h1', pos)) !== -1) {
    h1Positions.push(pos);
    pos += 3;
  }

  // If h1 appears 3+ times, trim to content after the last occurrence of the intro block
  if (h1Positions.length >= 3) {
    // Find the last h1 start, take content from 2nd h1 onwards
    clean = clean.slice(h1Positions[1]);
    // Then find a meaningful content start after the repeated intro
    const afterH1s = h1Positions.slice(1);
    if (afterH1s.length >= 2) {
      // Skip to content after 2nd h1 group
      clean = clean.slice(h1Positions[2] - h1Positions[1]);
    }
  } else if (h1Positions.length === 2) {
    clean = clean.slice(h1Positions[1]);
  }

  // Fix internal links - convert spanidea.com URLs to relative
  clean = clean.replace(/href="https:\/\/spanidea\.com\/([^"]+)"/g, 'href="/$1"');
  clean = clean.replace(/href="https:\/\/spanidea\.com"/g, 'href="/"');

  return clean.trim();
}

export default function DynamicPage() {
  const params = useParams();
  const location = useLocation();

  // Derive slug from the last path segment
  const pathSlug = location.pathname
    .replace(/^\//, '')
    .replace(/\/$/, '')
    .split('/')
    .pop();

  const page = pages.find((p) => p.slug === pathSlug);

  if (!page) {
    return (
      <div className="pt-20 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold mb-4" style={{ color: '#050a44' }}>Page Not Found</h1>
        <p className="text-gray-500 mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    );
  }

  const { title: heroTitle, subtitle: heroSubtitle, bannerImg } = extractPageHero(page.content);
  const bodyContent = cleanBodyContent(page.content);

  return (
    <main className="pt-16 lg:pt-20">
      {/* Page Hero */}
      <div className="page-hero relative overflow-hidden">
        {bannerImg && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${bannerImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.15,
            }}
          />
        )}
        <div className="relative z-10 max-w-4xl mx-auto">
          {heroTitle && <h1>{heroTitle}</h1>}
          {heroSubtitle && <p>{heroSubtitle}</p>}
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">{page.title}</span>
          </nav>
        </div>
      </div>

      {/* Page Content */}
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div
          className="wp-content"
          dangerouslySetInnerHTML={{ __html: bodyContent }}
        />
      </article>

      {/* CTA Footer */}
      <div className="py-14 text-center" style={{ background: '#f8faff' }}>
        <div className="max-w-2xl mx-auto px-4">
          <h3 className="text-2xl font-bold mb-3" style={{ color: '#050a44' }}>
            Ready to get started?
          </h3>
          <p className="text-gray-500 mb-6">
            Talk to our experts and discover how Spanidea can accelerate your next project.
          </p>
          <Link to="/contact" className="btn-primary">
            Contact Us Today
          </Link>
        </div>
      </div>
    </main>
  );
}
