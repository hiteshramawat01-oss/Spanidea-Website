import { Link } from 'react-router-dom';

const services = [
  { label: 'Embedded Systems & Firmware', href: '/embedded-systems-firmware-engineering' },
  { label: 'Silicon Engineering', href: '/silicon-engineering-hardware-design' },
  { label: 'IoT Engineering', href: '/iot-engineering-smart-connectivity' },
  { label: 'Software Product Engineering', href: '/software-product-engineering' },
  { label: 'Edge AI & Intelligent Systems', href: '/edge-ai-intelligent-systems' },
  { label: 'Artificial Intelligence & ML', href: '/artificial-intelligence-and-machine-learning' },
  { label: 'Cloud Services', href: '/cloud-services' },
  { label: 'Cybersecurity Services', href: '/cybersecurity-services' },
  { label: 'Data & Analytics', href: '/data-analytics' },
];

const solutions = [
  { label: 'UConnect', href: '/uconnect' },
  { label: 'Umanage', href: '/umanage' },
  { label: 'UCWMP', href: '/ucwmp' },
  { label: 'ANDSF', href: '/andsf' },
  { label: 'silRTOS', href: '/silrtos' },
];

const industries = [
  { label: 'Automotive', href: '/automotive' },
  { label: 'Banking & Financial Services', href: '/banking-financial-services-insurance' },
  { label: 'Telecom, Media & Entertainment', href: '/telecom-media-entertainment' },
  { label: 'Hi-Tech', href: '/hi-tech' },
  { label: 'Healthcare & Life Sciences', href: '/healthcare-life-sciences' },
  { label: 'Manufacturing & Industrial', href: '/manufacturing-industrial-engineering' },
];

const company = [
  { label: 'Company Overview', href: '/company-overview' },
  { label: 'Awards', href: '/awards' },
  { label: 'Partner Ecosystem', href: '/partner-ecosystem' },
  { label: 'Quality & ISO Certifications', href: '/quality-and-iso-certifications' },
  { label: 'Locations', href: '/locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#050a44' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-3xl font-black tracking-tight text-white">
                SPAN<span style={{ color: '#05a2d2' }}>IDEA</span>
              </span>
            </Link>
            <p className="text-sm text-blue-100 leading-relaxed mb-6">
              Engineering Innovation. Driving Digital. Powering AI.
            </p>
            <p className="text-sm text-blue-200 mb-1">5201 Great America Pkwy, Ste 256</p>
            <p className="text-sm text-blue-200 mb-4">Santa Clara, CA-95054</p>
            <div className="space-y-1 text-sm">
              <p><a href="mailto:info@spanidea.com" className="text-blue-300 hover:text-white transition-colors">info@spanidea.com</a></p>
              <p><a href="mailto:sales@spanidea.com" className="text-blue-300 hover:text-white transition-colors">sales@spanidea.com</a></p>
            </div>
            <div className="flex gap-3 mt-5">
              <a href="https://www.linkedin.com/company/spanidea-systems/" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 448 512"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>
              </a>
              <a href="https://www.youtube.com/@spanideasystem" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 576 512"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300 mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link to={s.href} className="text-sm text-blue-100 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions + Industries */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300 mb-4">Solutions</h4>
            <ul className="space-y-2 mb-8">
              {solutions.map((s) => (
                <li key={s.href}>
                  <Link to={s.href} className="text-sm text-blue-100 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300 mb-4">Industries</h4>
            <ul className="space-y-2">
              {industries.map((i) => (
                <li key={i.href}>
                  <Link to={i.href} className="text-sm text-blue-100 hover:text-white transition-colors">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-300 mb-4">Company</h4>
            <ul className="space-y-2">
              {company.map((c) => (
                <li key={c.href}>
                  <Link to={c.href} className="text-sm text-blue-100 hover:text-white transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-blue-300">
          <p>© {new Date().getFullYear()} Spanidea Systems Inc. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
