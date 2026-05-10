import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import { blogPosts } from '../data/blog';

const capabilities = [
  {
    icon: '🔧',
    title: 'Engineering Excellence',
    desc: 'Designing intelligent, scalable, and secure embedded systems, ASICs, and software products with a focus on innovation, performance, and end-to-end delivery.',
    href: '/embedded-systems-firmware-engineering',
  },
  {
    icon: '☁️',
    title: 'Digital Innovation',
    desc: 'Transforming customer experiences through cloud-native applications, enterprise mobility, DevOps, and IoT solutions that drive agility, efficiency, and growth.',
    href: '/cloud-services',
  },
  {
    icon: '🤖',
    title: 'AI-Driven Solutions',
    desc: 'Leveraging AI, ML, and deep learning to automate, predict, and personalize—turning data into insights and enabling smarter business decisions at scale.',
    href: '/artificial-intelligence-and-machine-learning',
  },
];

const caseStudies = [
  {
    title: 'Edge innovation powers US semiconductor giant',
    href: '/edge-innovation-powers-us-semiconductor-giant',
    image: 'https://spanidea.com/wp-content/uploads/2025/06/Untitled-design-4.webp',
    tag: 'Semiconductor',
  },
  {
    title: 'AI posture alignment transforms global yoga experience',
    href: '/ai-powered-posture-alignment-transforms-global-yoga-experience-for-leading-wellness-platform',
    image: 'https://spanidea.com/wp-content/uploads/2025/06/Untitled-design-1.webp',
    tag: 'AI / Wellness',
  },
  {
    title: 'LiDAR-based object tracking boosts vehicle safety accuracy',
    href: '/enhancing-urban-autonomy-lidar-based-object-tracking-system-boosts-vehicle-safety-perception-accuracy',
    image: 'https://spanidea.com/wp-content/uploads/2025/06/Untitled-design-3.webp',
    tag: 'Automotive',
  },
  {
    title: 'Time-series forecasting drives 80% accurate decisions',
    href: '/time-series-forecasting-enhances-decision-making-with-80-accuracy-for-global-tech-firm',
    image: 'https://spanidea.com/wp-content/uploads/2025/06/Untitled-design-2.webp',
    tag: 'Data Analytics',
  },
];

const stats = [
  { value: '500+', label: 'Engineers' },
  { value: '200+', label: 'Projects Delivered' },
  { value: '30+', label: 'Countries Served' },
  { value: '15+', label: 'Years of Experience' },
];

const industries = [
  { label: 'Automotive', href: '/automotive', icon: '🚗' },
  { label: 'Healthcare', href: '/healthcare-life-sciences', icon: '🏥' },
  { label: 'Telecom', href: '/telecom-media-entertainment', icon: '📡' },
  { label: 'Banking & Finance', href: '/banking-financial-services-insurance', icon: '🏦' },
  { label: 'Manufacturing', href: '/manufacturing-industrial-engineering', icon: '🏭' },
  { label: 'Hi-Tech', href: '/hi-tech', icon: '💻' },
  { label: 'Clean Energy', href: '/clean-energy-utility-sector', icon: '⚡' },
  { label: 'Retail', href: '/retail', icon: '🛍️' },
];

export default function Home() {
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <HeroSlider />

      {/* Stats bar */}
      <section style={{ background: '#050a44' }} className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-black text-white mb-1">{s.value}</div>
                <div className="text-sm text-blue-300 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#050a44' }}>
              Our Capabilities
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Driven by expertise and innovation, our capabilities reflect a deep commitment to solving complex challenges and delivering meaningful business impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {capabilities.map((cap) => (
              <Link key={cap.title} to={cap.href}
                className="group p-8 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 text-left">
                <div className="text-4xl mb-4">{cap.icon}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#050a44' }}>{cap.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{cap.desc}</p>
                <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20" style={{ background: '#f8faff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#050a44' }}>
              Industries We Serve
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Deep domain expertise across the industries shaping tomorrow.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {industries.map((ind) => (
              <Link key={ind.href} to={ind.href}
                className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-200 text-center group">
                <span className="text-3xl">{ind.icon}</span>
                <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-700">{ind.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#050a44' }}>
              Smart Engineering, Proven Outcomes
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Discover how Spanidea turns complex challenges into business wins, delivering technology that drives measurable growth.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.map((cs) => (
              <Link key={cs.href} to={cs.href}
                className="group rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden h-44">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white"
                      style={{ background: '#0a22c0' }}>
                      {cs.tag}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-sm font-bold text-gray-800 leading-snug group-hover:text-blue-700 transition-colors">
                    {cs.title}
                  </h4>
                  <span className="mt-3 inline-flex items-center text-xs text-blue-600 font-semibold gap-1">
                    Read case study <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/success-stories" className="btn-primary">
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* Why Spanidea */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #050a44 0%, #0a22c0 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
            Driving Innovation. Delivering Impact.
          </h2>
          <p className="text-blue-100 max-w-3xl mx-auto text-lg mb-12">
            Spanidea empowers businesses to scale faster and smarter. Through our deep domain expertise and future-ready technologies, we deliver intelligent solutions that create lasting competitive advantage.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { title: 'End-to-End Expertise', desc: 'From silicon to software, cloud to AI — we cover every layer of the technology stack.' },
              { title: 'Global Delivery', desc: 'Agile teams across the US, India, and Europe delivering quality at scale, around the clock.' },
              { title: 'Industry-First Thinking', desc: 'Domain-specific engineering combined with cutting-edge R&D to future-proof your products.' },
            ].map((item) => (
              <div key={item.title} className="p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 text-left">
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link to="/company-overview" className="btn-outline-white">
              About Spanidea
            </Link>
            <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: '#050a44' }}>
              Talk to Our Experts
            </Link>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: '#050a44' }}>
                Latest Insights
              </h2>
              <p className="text-gray-500">Thought leadership from the Spanidea engineering team.</p>
            </div>
            <Link to="/blog" className="hidden sm:inline-block btn-primary">
              View All Posts
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`}
                className="group rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                {post.image && (
                  <div className="overflow-hidden h-48">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs text-gray-400 mb-2">{post.date}</p>
                  <h3 className="font-bold text-gray-800 leading-snug mb-3 group-hover:text-blue-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center text-sm text-blue-600 font-semibold gap-1">
                    Read more <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link to="/blog" className="btn-primary">View All Posts</Link>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-16" style={{ background: '#f8faff' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#050a44' }}>
            Your Career Journey Starts Here
          </h2>
          <p className="text-gray-500 mb-8 text-lg max-w-2xl mx-auto">
            Join hands with industry leaders, sharpen your skills, and be a driving force behind groundbreaking innovation in today's evolving business world.
          </p>
          <a
            href="mailto:hr@spanidea.com"
            className="btn-primary"
          >
            Explore Careers
          </a>
        </div>
      </section>
    </main>
  );
}
