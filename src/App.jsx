import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DynamicPage from './pages/DynamicPage';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="pt-20 min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-black mb-4" style={{ color: '#0a22c0' }}>404</h1>
      <h2 className="text-2xl font-bold mb-4" style={{ color: '#050a44' }}>Page Not Found</h2>
      <p className="text-gray-500 mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <a href="/" className="btn-primary">Go Home</a>
    </div>
  );
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Blog */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* WordPress pages */}
          <Route path="/5g-next-gen-wireless-services" element={<DynamicPage />} />
          <Route path="/andsf" element={<DynamicPage />} />
          <Route path="/ai-powered-posture-alignment-transforms-global-yoga-experience-for-leading-wellness-platform" element={<DynamicPage />} />
          <Route path="/analytics-data-science-ai" element={<DynamicPage />} />
          <Route path="/application-development-and-modernization" element={<DynamicPage />} />
          <Route path="/artificial-intelligence-and-machine-learning" element={<DynamicPage />} />
          <Route path="/automotive" element={<DynamicPage />} />
          <Route path="/awards" element={<DynamicPage />} />
          <Route path="/banking-financial-services-insurance" element={<DynamicPage />} />
          <Route path="/brainchip" element={<DynamicPage />} />
          <Route path="/brochures" element={<DynamicPage />} />
          <Route path="/clean-energy-utility-sector" element={<DynamicPage />} />
          <Route path="/cloud-services" element={<DynamicPage />} />
          <Route path="/company-overview" element={<DynamicPage />} />
          <Route path="/cookie-policy" element={<DynamicPage />} />
          <Route path="/cybersecurity-services" element={<DynamicPage />} />
          <Route path="/data-analytics" element={<DynamicPage />} />
          <Route path="/digital-accessibility-services" element={<DynamicPage />} />
          <Route path="/digital-transformation-and-strategy-consulting" element={<DynamicPage />} />
          <Route path="/edge-ai-intelligent-systems" element={<DynamicPage />} />
          <Route path="/edge-innovation-powers-us-semiconductor-giant" element={<DynamicPage />} />
          <Route path="/embedded-systems-firmware-engineering" element={<DynamicPage />} />
          <Route path="/enhancing-urban-autonomy-lidar-based-object-tracking-system-boosts-vehicle-safety-perception-accuracy" element={<DynamicPage />} />
          <Route path="/healthcare-life-sciences" element={<DynamicPage />} />
          <Route path="/hi-tech" element={<DynamicPage />} />
          <Route path="/iot-engineering-smart-connectivity" element={<DynamicPage />} />
          <Route path="/locations" element={<DynamicPage />} />
          <Route path="/manufacturing-industrial-engineering" element={<DynamicPage />} />
          <Route path="/networking-wi-fi-solutions" element={<DynamicPage />} />
          <Route path="/opensync" element={<DynamicPage />} />
          <Route path="/partner-ecosystem" element={<DynamicPage />} />
          <Route path="/partner-ecosystem/:sub" element={<DynamicPage />} />
          <Route path="/privacy-policy" element={<DynamicPage />} />
          <Route path="/quality-and-iso-certifications" element={<DynamicPage />} />
          <Route path="/risc-v-software-engineering" element={<DynamicPage />} />
          <Route path="/retail" element={<DynamicPage />} />
          <Route path="/silicon-engineering-hardware-design" element={<DynamicPage />} />
          <Route path="/software-product-engineering" element={<DynamicPage />} />
          <Route path="/studiox" element={<DynamicPage />} />
          <Route path="/success-stories" element={<DynamicPage />} />
          <Route path="/telecom-media-entertainment" element={<DynamicPage />} />
          <Route path="/terms-conditions" element={<DynamicPage />} />
          <Route path="/time-series-forecasting-enhances-decision-making-with-80-accuracy-for-global-tech-firm" element={<DynamicPage />} />
          <Route path="/ucwmp" element={<DynamicPage />} />
          <Route path="/uconnect" element={<DynamicPage />} />
          <Route path="/umanage" element={<DynamicPage />} />
          <Route path="/videos" element={<DynamicPage />} />
          <Route path="/whitepapers" element={<DynamicPage />} />
          <Route path="/silrtos" element={<DynamicPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
