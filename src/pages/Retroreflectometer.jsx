import React from 'react';
import { Link } from 'react-router-dom';

export default function Retroreflectometer() {
  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-primary">SERVICES</Link>
        <span>/</span>
        <span className="text-primary font-bold">RETROREFLECTOMETER</span>
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
            <span>PAVEMENT MARKING &amp; SIGN VISIBILITY</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Retroreflectometer Calibration &amp; Technical Services
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
            Accurate pavement marking and traffic sign visibility audits depend on stable optical alignment and verified illumination geometry. PTS provides comprehensive maintenance, optical diagnostics, reference calibration, and technical support for handheld and mobile retroreflectometers.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-2">
            <Link to="/contact" className="px-6 py-3 rounded-lg bg-primary-container text-on-primary font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-primary transition-all text-center">
              Schedule Retroreflectometer Service
            </Link>
            <Link to="/products#retroreflectometer" className="px-6 py-3 rounded-lg bg-surface-container-high text-on-surface font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-surface-bright transition-all border border-outline-variant text-center">
              View Retroreflectometer Product
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-surface-container-high bg-surface-container-lowest shadow-md">
          <img alt="Road marking retroreflectometer operating on highway lane line" className="w-full h-56 sm:h-72 lg:h-80 object-cover" src="/retroreflectometer.jpg" />
        </div>
      </div>

      {/* Subsystem Capabilities */}
      <div className="flex flex-col gap-6" id="retro-specs">
        <h2 className="text-2xl font-bold text-primary">Retroreflectometer Service &amp; Calibration Scope</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-3">
            <span className="material-symbols-outlined text-primary-container text-3xl">visibility</span>
            <h3 className="text-lg font-bold text-primary">30m Optical Geometry Verification</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Precision optical emitter and receiver alignment for 30-meter simulated viewing angles complying with ASTM E1710 and EN 1436 for R<sub>L</sub> and Q<sub>d</sub>.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-3">
            <span className="material-symbols-outlined text-secondary text-3xl">tune</span>
            <h3 className="text-lg font-bold text-primary">Reference Standard Calibration</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Multi-point linearity verification against traceable calibration reference blocks for white, yellow, and raised pavement marking profiles.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-3">
            <span className="material-symbols-outlined text-tertiary-container text-3xl">build</span>
            <h3 className="text-lg font-bold text-primary">Preventive Maintenance &amp; Repair</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Optical window cleaning, stray-light seal replacement, wheel encoder servicing, battery management, and internal electronics troubleshooting.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-3">
            <span className="material-symbols-outlined text-primary-container text-3xl">water_drop</span>
            <h3 className="text-lg font-bold text-primary">Dry &amp; Wet Condition Testing Support</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Configuration and calibration checks for dry, wet-recovery, and continuous-wetting road marking retroreflectivity field operations.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-3">
            <span className="material-symbols-outlined text-secondary text-3xl">satellite_alt</span>
            <h3 className="text-lg font-bold text-primary">GNSS &amp; Data Logging Sync</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Firmware updates, onboard GPS coordinate logging diagnostics, and seamless export validation to CSV and GIS asset management workflows.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-3">
            <span className="material-symbols-outlined text-primary text-3xl">support_agent</span>
            <h3 className="text-lg font-bold text-primary">Operator Training &amp; Field Support</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Dedicated technical assistance, QA/QC threshold configuration, and rapid troubleshooting to keep road safety inspection teams on schedule.
            </p>
          </div>
        </div>
      </div>

      {/* Spare Parts Strip */}
      <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container-high flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-primary-container font-bold uppercase">// RETROREFLECTOMETER SPARE PARTS SUPPLY</span>
          <h3 className="text-lg font-bold text-primary">Calibration Reference Blocks, Optical Lamps, Windows, Seals &amp; Batteries</h3>
          <p className="text-sm text-on-surface-variant">We supply genuine replacement parts and consumables for handheld and mobile retroreflectometers.</p>
        </div>
        <Link to="/contact" className="shrink-0 px-5 py-2.5 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors">
          Order Retroreflectometer Parts
        </Link>
      </div>
    </main>
  );
}
