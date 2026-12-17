import React from 'react';
import { Link } from 'react-router-dom';

export default function SoftwareAndData() {
  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-primary font-bold">SOFTWARE & SURVEY DATA PROCESSING</span>
      </div>

      {/* Header / Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <a
            href="https://skonetechsupport.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30 hover:bg-surface-container-high hover:border-primary-container/60 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
            <span>DEVELOPED BY S&apos;KONE TECH SUPPORT</span>
            <span className="material-symbols-outlined text-[14px]">open_in_new</span>
          </a>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Software &amp; Survey Data Processing Workflows
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
            All road survey and pavement data processing software is developed by{' '}
            <a
              href="https://skonetechsupport.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline decoration-primary-container/50 underline-offset-2 hover:text-primary-container transition-colors"
            >
              S&apos;KOne Tech Support
            </a>
            . Raw sensor streams are transformed into actionable engineering deliverables through data QA/QC, quarter-car simulation filtering, moduli back-calculation, and automated GIS shapefile formatting.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-2">
            <Link to="/contact" className="px-6 py-3 rounded-lg bg-primary-container text-on-primary font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-primary transition-all text-center">
              Request Data Processing QA/QC
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-surface-container-high bg-surface-container-lowest shadow-md">
          <img alt="Civil survey software and telemetry dashboard" className="w-full h-56 sm:h-72 lg:h-80 object-cover" src="/software-dashboard.jpg" />
        </div>
      </div>

      {/* Software Lineup: Current & Upcoming */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">// SOFTWARE LINEUP</span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-primary tracking-tight">
            Available &amp; Upcoming Software Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Currently Available: FWD Data Processing Software */}
          <div className="p-6 rounded-xl bg-surface-container border border-primary-container/40 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-mono text-[11px] font-bold border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  AVAILABLE NOW
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">ASTM D4694 / AASHTO R32</span>
              </div>
              <h3 className="text-xl font-bold text-primary">FWD Data Processing Software</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Our currently available flagship software suite for Falling Weight Deflectometer (FWD) and Heavy Weight Deflectometer (HWD) fleets—handling batch drop ingestion, automated QA/QC filtering, BELLS3 temperature &amp; load normalization, layer moduli back-calculation, and LRS-aligned GIS/Excel exports.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products#fwd-software"
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors"
              >
                View FWD Software Details
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-primary font-bold text-xs uppercase tracking-wider hover:border-primary transition-colors"
              >
                Request Demo / License
              </Link>
            </div>
          </div>

          {/* Upcoming Software */}
          <div className="p-6 rounded-xl bg-surface-container-low border border-dashed border-outline-variant flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-50 text-amber-700 font-mono text-[11px] font-bold border border-amber-200">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  UPCOMING
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">IN DEVELOPMENT</span>
              </div>
              <h3 className="text-xl font-bold text-primary">More Survey &amp; Telemetry Software Coming Soon</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                We are actively expanding our software ecosystem beyond FWD processing. Upcoming releases will include dedicated modules for NSV IRI &amp; rutting analysis, retroreflectometer calibration &amp; reporting, and automated multi-sensor GIS/LRS deliverables.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-primary font-bold text-xs uppercase tracking-wider hover:border-primary transition-colors"
              >
                Inquire About Upcoming Tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core FWD Workflow */}
      <section className="p-6 sm:p-8 rounded-xl bg-surface-container border border-surface-container-high grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-secondary text-3xl">calculate</span>
            <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">// CORE FWD WORKFLOW</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-primary">
            Layer Moduli Back-Calculation &amp; Structural Analysis
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Translating impulse deflectometer basins into elastic modulus (E-values) for asphalt, base, subbase, and subgrade layers. We employ automated iterative inversion algorithms in ELMOD, BAKFAA, and MODULUS.
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="font-mono text-xs text-on-surface bg-surface-container-lowest p-4 rounded-lg border border-outline-variant leading-relaxed">
            <div className="text-primary font-bold uppercase mb-1">Corrections &amp; Normalization</div>
            BELLS3 automated asphalt temperature adjustment &amp; load normalization to 40kN/50kN.
          </div>
          <div className="font-mono text-xs text-on-surface bg-surface-container-lowest p-4 rounded-lg border border-outline-variant leading-relaxed">
            <div className="text-primary font-bold uppercase mb-1">Supported Formats</div>
            Batch FWD/HWD drop ingestion with ELMOD, BAKFAA, CSV, SHP &amp; GeoJSON outputs.
          </div>
        </div>
      </section>
    </main>
  );
}
