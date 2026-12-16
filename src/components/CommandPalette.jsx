import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SEARCH_ITEMS = [
  { title: "Network Survey Vehicles (NSV)", category: "Fleet Division", desc: "Laser profilometer, DAQ sync & DGPS", path: "/nsv" },
  { title: "Falling Weight Deflectometer (FWD)", category: "Fleet Division", desc: "AASHTO R32, geophone diagnostics & moduli", path: "/fwd" },
  { title: "Mobile Bridge Inspection Unit (MBIU)", category: "Fleet Division", desc: "Proportional hydraulics & remote telemetry", path: "/mbiu" },
  { title: "Software & Survey Data Processing", category: "Core Services", desc: "Developed by S'KOne Tech Support — Quarter-car IRI, moduli & GIS shapefiles", path: "/software-and-data" },
  { title: "Retroreflectometer Service & Calibration", category: "Fleet Division", desc: "30m optical alignment, RL/Qd reference calibration & support", path: "/retroreflectometer" },
  { title: "Products — Retroreflectometer & FWD Software", category: "Products", desc: "Road marking retroreflectometers and FWD post-processing software", path: "/products" },
  { title: "Retroreflectometer", category: "Product", desc: "ASTM E1710 / EN 1436 road marking & traffic sign retroreflectivity", path: "/products#retroreflectometer" },
  { title: "FWD Data Processing Software", category: "Product", desc: "Developed by S'KOne Tech Support — BELLS3 normalization, moduli inversion & GIS", path: "/products#fwd-software" },
  { title: "OEM & Replacement Spare Parts", category: "Spare Parts", desc: "Sensors, geophones, valves, optics & cables for NSV, FWD, MBIU & Retroreflectometers", path: "/products#spare-parts" },
  { title: "All Services & SLA Portfolio", category: "Service Directory", desc: "Technical SLAs, rapid dispatch & service tiers", path: "/services" },
  { title: "Corporate Credentials & Standards", category: "About PTS", desc: "Quality standards, leadership & engineering lab", path: "/about" },
  { title: "24/7 Field Support Dispatch Portal", category: "Emergency Dispatch", desc: "Direct ticket submission & technician deployment", path: "/contact" }
];

export default function CommandPalette({ isOpen, onClose, onToggle }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const filtered = SEARCH_ITEMS.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.desc.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onToggle) onToggle();
        else if (isOpen) onClose();
      } else if (!isOpen) {
        return;
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        const activeEl = document.activeElement;
        if (activeEl && activeEl.tagName === 'A') return;
        e.preventDefault();
        handleSelect(filtered[activeIndex].path);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onToggle, filtered, activeIndex]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search fleet specifications and services"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-surface-container-high overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-surface-container-high bg-slate-50">
          <span className="material-symbols-outlined text-primary-container text-2xl">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search fleet systems, technical specs, or engineering services..."
            className="w-full bg-transparent text-primary placeholder-on-surface-variant/60 focus:outline-none text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="hidden sm:inline-block px-2 py-0.5 rounded bg-surface-container-high text-xs font-mono text-on-surface-variant border border-outline-variant hover:text-primary"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] sm:max-h-96 overflow-y-auto p-2 flex flex-col gap-1">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const skoneLabel = "S'KOne Tech Support";
              const descParts = item.desc.includes(skoneLabel) ? item.desc.split(skoneLabel) : null;
              const isHighlighted = idx === activeIndex;
              return (
                <div
                  key={item.path}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item.path)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(item.path);
                    }
                  }}
                  className={`w-full text-left p-3 rounded-xl flex items-center justify-between gap-4 transition-colors group cursor-pointer ${
                    isHighlighted ? 'bg-surface-container-high' : 'hover:bg-surface-container-high'
                  }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-primary group-hover:text-primary-container transition-colors">
                        {item.title}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-surface-container text-[10px] font-mono text-secondary border border-secondary/20">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-xs text-on-surface-variant">
                      {descParts ? (
                        <>
                          {descParts[0]}
                          <a
                            href="https://skonetechsupport.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-primary font-semibold underline decoration-primary-container/50 underline-offset-2 hover:text-primary-container transition-colors"
                          >
                            {skoneLabel}
                          </a>
                          {descParts[1]}
                        </>
                      ) : (
                        item.desc
                      )}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-sm text-on-surface-variant">
              No matching specifications or services found for "{query}".
            </div>
          )}
        </div>

        {/* Palette Footer */}
        <div className="px-4 py-2.5 bg-surface-container-low border-t border-surface-container-high text-xs font-mono text-on-surface-variant flex flex-wrap items-center justify-between gap-2">
          <span>Use arrow keys or click to navigate</span>
          <span>PTS Telemetry Engine v4.8</span>
        </div>
      </div>
    </div>
  );
}
