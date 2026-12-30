import { Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import ScrollToTop from './components/ScrollToTop';
import Portal from './pages/Portal';
import Home from './pages/Home';
import Atrium from './pages/Atrium';
import About from './pages/About';
import Gallery from './pages/Gallery';
import VirtualTour from './pages/VirtualTour';
import Faqs from './pages/Faqs';
import Contact from './pages/Contact';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/panchhi-royal-palace" element={<Home />} />
        <Route path="/the-atrium" element={<Atrium />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/virtual-tour" element={<VirtualTour />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/contact" element={<Contact />} />

        {/* Keep old .html links working */}
        <Route path="/index.html" element={<Navigate to="/panchhi-royal-palace" replace />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="/gallery.html" element={<Navigate to="/gallery" replace />} />
        <Route path="/virtual-tour.html" element={<Navigate to="/virtual-tour" replace />} />
        <Route path="/faqs.html" element={<Navigate to="/faqs" replace />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Analytics />
    </>
  );
}
