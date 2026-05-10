import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero */}
      <div className="page-hero">
        <div className="max-w-3xl mx-auto">
          <h1>Get in Touch</h1>
          <p>Have a project in mind? We'd love to hear from you. Reach out and our team will get back to you shortly.</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">Contact</span>
          </nav>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#050a44' }}>Contact Information</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: '#f0f4ff' }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#0a22c0" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Headquarters</p>
                  <p className="text-gray-500 text-sm mt-1">5201 Great America Pkwy, Ste 256<br />Santa Clara, CA-95054, USA</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#f0f4ff' }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#0a22c0" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Email</p>
                  <div className="text-sm mt-1 space-y-1">
                    <p><span className="text-gray-400">General: </span><a href="mailto:info@spanidea.com" className="text-blue-600 hover:underline">info@spanidea.com</a></p>
                    <p><span className="text-gray-400">Sales: </span><a href="mailto:sales@spanidea.com" className="text-blue-600 hover:underline">sales@spanidea.com</a></p>
                    <p><span className="text-gray-400">Careers: </span><a href="mailto:hr@spanidea.com" className="text-blue-600 hover:underline">hr@spanidea.com</a></p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#f0f4ff' }}>
                  <svg className="w-5 h-5 fill-[#0a22c0]" viewBox="0 0 448 512">
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Follow Us</p>
                  <div className="flex gap-3 mt-2">
                    <a href="https://www.linkedin.com/company/spanidea-systems/" target="_blank" rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline">LinkedIn</a>
                    <span className="text-gray-300">|</span>
                    <a href="https://www.youtube.com/@spanideasystem" target="_blank" rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline">YouTube</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="rounded-xl p-10 text-center" style={{ background: '#f0f4ff' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: '#0a22c0' }}>
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: '#050a44' }}>Message Sent!</h3>
                <p className="text-gray-500">Thank you for reaching out. Our team will get back to you within 1 business day.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 btn-primary text-sm">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-bold mb-6" style={{ color: '#050a44' }}>Send a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                      style={{ '--tw-ring-color': '#0a22c0' }}
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">How can we help? *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm resize-none"
                    placeholder="Tell us about your project or question..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
