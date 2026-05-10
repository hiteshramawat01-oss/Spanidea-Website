import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigation } from '../data/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(null);
  const location = useLocation();

  const toggleMobile = (label) =>
    setOpenMobileMenu(openMobileMenu === label ? null : label);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setMobileOpen(false)}>
            <span className="text-2xl font-black tracking-tight" style={{ color: '#050a44' }}>
              SPAN<span style={{ color: '#0a22c0' }}>IDEA</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              item.children.length > 0 ? (
                <div key={item.label} className="dropdown-parent">
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-gray-700 hover:text-blue-700 rounded-md transition-colors"
                  >
                    {item.label}
                    <svg className="w-4 h-4 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="dropdown-menu">
                    {item.children.map((child) => (
                      <Link key={child.href} to={child.href}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-blue-700 rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              )
            ))}
            <Link
              to="/contact"
              className="ml-4 btn-primary text-sm"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {navigation.map((item) => (
              <div key={item.label}>
                {item.children.length > 0 ? (
                  <>
                    <button
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-gray-800 hover:bg-blue-50 rounded-md"
                      onClick={() => toggleMobile(item.label)}
                    >
                      {item.label}
                      <svg
                        className={`w-4 h-4 transition-transform ${openMobileMenu === item.label ? 'rotate-180' : ''}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {openMobileMenu === item.label && (
                      <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-blue-100 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block py-2 text-sm text-gray-600 hover:text-blue-700"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className="block px-3 py-2.5 text-sm font-semibold text-gray-800 hover:bg-blue-50 rounded-md"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-3 pb-2">
              <Link
                to="/contact"
                className="block btn-primary text-center text-sm"
                onClick={() => setMobileOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
