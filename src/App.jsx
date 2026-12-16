import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import SpecModal from './components/SpecModal';
import TicketModal from './components/TicketModal';
import WhatsAppButton from './components/WhatsAppButton';
import SeoManager from './components/SeoManager';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import NSV from './pages/NSV';
import FWD from './pages/FWD';
import MBIU from './pages/MBIU';
import SoftwareAndData from './pages/SoftwareAndData';
import Retroreflectometer from './pages/Retroreflectometer';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSpecKey, setActiveSpecKey] = useState(null);
  const [activeTicket, setActiveTicket] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <SeoManager />
      {/* Global Navigation Header */}
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      {/* Main Page Routing */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home onOpenSpec={setActiveSpecKey} onTicketCreated={setActiveTicket} />} />
          <Route path="/index.html" element={<Home onOpenSpec={setActiveSpecKey} onTicketCreated={setActiveTicket} />} />

          <Route path="/about" element={<About />} />
          <Route path="/about.html" element={<About />} />

          <Route path="/services" element={<Services />} />
          <Route path="/services.html" element={<Services />} />

          <Route path="/nsv" element={<NSV />} />
          <Route path="/nsv.html" element={<NSV />} />

          <Route path="/fwd" element={<FWD />} />
          <Route path="/fwd.html" element={<FWD />} />

          <Route path="/mbiu" element={<MBIU />} />
          <Route path="/mbiu.html" element={<MBIU />} />

          <Route path="/software-and-data" element={<SoftwareAndData />} />
          <Route path="/software-and-data.html" element={<SoftwareAndData />} />

          <Route path="/retroreflectometer" element={<Retroreflectometer />} />
          <Route path="/retroreflectometer.html" element={<Retroreflectometer />} />

          <Route path="/products" element={<Products onOpenSpec={setActiveSpecKey} />} />
          <Route path="/products.html" element={<Products onOpenSpec={setActiveSpecKey} />} />

          <Route path="/contact" element={<Contact onTicketCreated={setActiveTicket} />} />
          <Route path="/contact.html" element={<Contact onTicketCreated={setActiveTicket} />} />

          <Route path="/privacy" element={<Privacy />} />
          <Route path="/privacy.html" element={<Privacy />} />

          <Route path="/terms" element={<Terms />} />
          <Route path="/terms.html" element={<Terms />} />

          {/* Catch-all 404 */}
          <Route
            path="*"
            element={
              <main className="w-full pt-28 pb-20 px-4 sm:px-6 max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
                <span className="px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30">
                  404 • PAGE NOT FOUND
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                  Requested Page Not Found
                </h1>
                <p className="text-base text-on-surface-variant max-w-xl">
                  The URL you entered does not match an active PTS page. Return to the home overview or browse our services and products.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Link to="/" className="px-5 py-2.5 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors">
                    Go to Home
                  </Link>
                  <Link to="/services" className="px-5 py-2.5 rounded bg-surface-container-high text-primary font-bold text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors border border-outline-variant">
                    View Services
                  </Link>
                  <Link to="/contact" className="px-5 py-2.5 rounded bg-surface-container-high text-primary font-bold text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors border border-outline-variant">
                    Contact Support
                  </Link>
                </div>
              </main>
            }
          />
        </Routes>
      </div>

      {/* Global Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <WhatsAppButton />
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onToggle={() => setSearchOpen(prev => !prev)}
      />
      <SpecModal specKey={activeSpecKey} onClose={() => setActiveSpecKey(null)} />
      <TicketModal ticketData={activeTicket} onClose={() => setActiveTicket(null)} />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
