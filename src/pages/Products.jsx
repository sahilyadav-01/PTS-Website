import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Products({ onOpenSpec }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setSelectedCategory('all');
    }
  }, [hash]);

  useEffect(() => {
    if (hash && selectedCategory === 'all') {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const timer = setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return () => clearTimeout(timer);
      }
    }
  }, [hash, selectedCategory]);

  const showRetro = selectedCategory === 'all' || selectedCategory === 'retroreflectometer';
  const showFwdSoftware = selectedCategory === 'all' || selectedCategory === 'fwd-software';
  const showSpareParts = selectedCategory === 'all' || selectedCategory === 'spare-parts';

  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-primary font-bold">PRODUCTS</span>
      </div>

      {/* Header Section */}
      <div className="flex flex-col gap-5">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          <span>SURVEY HARDWARE &amp; SOFTWARE SOLUTIONS</span>
        </div>
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
          Precision Road Survey &amp; Analysis Products
        </h1>
        <p className="text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Industry-grade instrumentation and civil engineering software built for accurate pavement visibility assessment, falling weight deflectometer data processing, and compliant infrastructure reporting.
        </p>

        {/* Product Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-colors border ${selectedCategory === 'all'
                ? 'bg-primary-container text-on-primary border-primary-container shadow-sm'
                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:text-primary hover:bg-surface-container-high'
              }`}
          >
            All Products &amp; Spare Parts
          </button>
          <button
            onClick={() => setSelectedCategory('retroreflectometer')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-colors border ${selectedCategory === 'retroreflectometer'
                ? 'bg-primary-container text-on-primary border-primary-container shadow-sm'
                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:text-primary hover:bg-surface-container-high'
              }`}
          >
            Retroreflectometer
          </button>
          <button
            onClick={() => setSelectedCategory('fwd-software')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-colors border ${selectedCategory === 'fwd-software'
                ? 'bg-secondary text-on-secondary border-secondary shadow-sm'
                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:text-primary hover:bg-surface-container-high'
              }`}
          >
            FWD Data Processing Software
          </button>
          <button
            onClick={() => setSelectedCategory('spare-parts')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider font-bold transition-colors border ${selectedCategory === 'spare-parts'
                ? 'bg-primary text-on-primary border-primary shadow-sm'
                : 'bg-surface-container text-on-surface-variant border-outline-variant hover:text-primary hover:bg-surface-container-high'
              }`}
          >
            Machine Spare Parts
          </button>
        </div>
      </div>

      {/* Products Showcase */}
      <div className="flex flex-col gap-10">
        {/* Product 1: Retroreflectometer */}
        {showRetro && (
          <section
            id="retroreflectometer"
            className="scroll-mt-24 p-5 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high shadow-sm hover:border-primary-container/40 transition-all flex flex-col gap-6 sm:gap-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-surface-container-high bg-slate-900 shadow-md">
                <img
                  src="/retroreflectometer.jpg"
                  alt="PTS Road Marking and Traffic Sign Retroreflectometer"
                  className="w-full h-56 sm:h-72 lg:h-80 object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-sky-50 text-sky-700 font-mono text-xs font-bold border border-sky-200">
                    <span className="material-symbols-outlined text-[16px]">visibility</span>
                    <span>OPTICAL ROAD &amp; SIGN INSTRUMENTATION</span>
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant bg-surface-container-low px-2.5 py-1 rounded border border-outline-variant">
                    ASTM E1710 / EN 1436
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Retroreflectometer
                </h2>

                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  High-precision portable and mobile retroreflectivity measurement instruments engineered to evaluate nighttime visibility (R<sub>L</sub>) and daytime luminance (Q<sub>d</sub>) of highway pavement markings, raised pavement markers, and vertical traffic signs across dry and wet road conditions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-primary-container font-bold uppercase">Standard Geometry</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">30m Simulated Viewing (ASTM E1710)</div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-primary-container font-bold uppercase">Measured Output</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">R<sub>L</sub>, Q<sub>d</sub> &amp; R<sub>A</sub> (mcd·m⁻²·lx⁻¹)</div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-primary-container font-bold uppercase">Field Traceability</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">Integrated GNSS + Timestamped Logs</div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-primary-container font-bold uppercase">Calibration &amp; Service</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">Reference Glass Block &amp; Full PTS Support</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface font-mono pt-1">
                  <div className="flex items-center gap-2">✓ Dry &amp; wet continuous-wetting testing</div>
                  <div className="flex items-center gap-2">✓ White, yellow &amp; profiled markings</div>
                  <div className="flex items-center gap-2">✓ Daylight-readable touchscreen UI</div>
                  <div className="flex items-center gap-2">✓ USB, CSV &amp; GIS shapefile export</div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">request_quote</span>
                    <span>Request Quote &amp; Calibration</span>
                  </Link>
                  {onOpenSpec && (
                    <button
                      onClick={() => onOpenSpec('retroreflectometer')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-surface-container-high text-primary font-bold text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors border border-outline-variant"
                    >
                      <span className="material-symbols-outlined text-[18px]">menu_book</span>
                      <span>Technical Specs</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Product 2: FWD Data Processing Software */}
        {showFwdSoftware && (
          <section
            id="fwd-software"
            className="scroll-mt-24 p-5 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high shadow-sm hover:border-secondary/40 transition-all flex flex-col gap-6 sm:gap-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-5 lg:order-2 rounded-xl overflow-hidden border border-surface-container-high bg-slate-900 shadow-md">
                <img
                  src="/fwd-software.png"
                  alt="FWD Data Processing Software developed by S'KOne Tech Support"
                  className="w-full h-56 sm:h-72 lg:h-80 object-cover"
                />
              </div>

              <div className="lg:col-span-7 lg:order-1 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href="https://skonetechsupport.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-50 text-cyan-700 font-mono text-xs font-bold border border-cyan-200 hover:bg-cyan-100 hover:border-cyan-300 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">analytics</span>
                    <span>DEVELOPED BY S'KONE TECH SUPPORT</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                  <span className="font-mono text-xs text-on-surface-variant bg-surface-container-low px-2.5 py-1 rounded border border-outline-variant">
                    ASTM D4694 / AASHTO R32
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  FWD Data Processing Software
                </h2>

                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Developed by{' '}
                  <a
                    href="https://skonetechsupport.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold underline decoration-secondary/50 underline-offset-2 hover:text-secondary transition-colors"
                  >
                    S'KOne Tech Support
                  </a>
                  , this comprehensive post-processing, QA/QC validation, and back-calculation software suite is built for Falling Weight Deflectometer (FWD) and Heavy Weight Deflectometer (HWD) survey fleets—converting raw field drop files into normalized deflection basins, layer elastic moduli, and agency-ready structural evaluation outputs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-secondary font-bold uppercase">Automated QA/QC</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">Seating Drop &amp; Sensor Spike Filtering</div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-secondary font-bold uppercase">Normalization</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">BELLS3 Temp &amp; 40/50 kN Load Scaling</div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-secondary font-bold uppercase">Moduli Inversion</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">Multi-Layer E-Values &amp; SN<sub>eff</sub> Analysis</div>
                  </div>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant">
                    <div className="font-mono text-[11px] text-secondary font-bold uppercase">Interoperability</div>
                    <div className="text-sm font-semibold text-primary mt-0.5">ELMOD / BAKFAA, CSV, SHP &amp; GeoJSON</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface font-mono pt-1">
                  <div className="flex items-center gap-2">✓ Batch FWD/HWD drop file ingestion</div>
                  <div className="flex items-center gap-2">✓ Deflection basin &amp; time-history viewer</div>
                  <div className="flex items-center gap-2">✓ Subgrade modulus &amp; overlay design</div>
                  <div className="flex items-center gap-2">✓ LRS-aligned GIS &amp; Excel deliverables</div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-secondary text-on-secondary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    <span>Request License / Live Demo</span>
                  </Link>
                  {onOpenSpec && (
                    <button
                      onClick={() => onOpenSpec('fwdSoftware')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-surface-container-high text-primary font-bold text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors border border-outline-variant"
                    >
                      <span className="material-symbols-outlined text-[18px]">menu_book</span>
                      <span>Technical Specs</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section 3: Spare Parts for All Machines */}
        {showSpareParts && (
          <section
            id="spare-parts"
            className="scroll-mt-24 p-5 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high shadow-sm flex flex-col gap-6"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded bg-amber-50 text-amber-700 font-mono text-xs font-bold border border-amber-200">
                  <span className="material-symbols-outlined text-[16px]">inventory</span>
                  <span>OEM &amp; REPLACEMENT SPARE PARTS</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Spare Parts for All Survey &amp; Inspection Machines
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant max-w-3xl leading-relaxed">
                  We supply verified genuine and replacement spare parts across all supported road survey and bridge inspection machines to keep your fleet operational with minimal turnaround time.
                </p>
              </div>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_cart_checkout</span>
                <span>Request Spare Parts Quote</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <span className="material-symbols-outlined text-primary-container">directions_car</span>
                  <span>Network Survey Vehicle (NSV) Spare Parts</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  100Hz laser profilometer sensors, transverse laser modules, optical DMI wheel encoders, GNSS/IMU antennas, trigger boxes, and power/DAQ cable assemblies.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <span className="material-symbols-outlined text-secondary">vertical_align_bottom</span>
                  <span>Falling Weight Deflectometer (FWD / HWD) Spare Parts</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Seismic geophone transducers, geophone holders, dynamic load cells, rubber impact buffers, hydraulic catch seals, solenoid release valves, and drop cylinders.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <span className="material-symbols-outlined text-tertiary-container">construction</span>
                  <span>Mobile Bridge Inspection Unit (MBIU) Spare Parts</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Electro-hydraulic proportional valves, wireless radio remote transmitters &amp; receivers, safety limit/tilt switches, e-stop relays, and hydraulic seal kits.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <span className="material-symbols-outlined text-sky-600">visibility</span>
                  <span>Retroreflectometer Spare Parts</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Traceable calibration reference blocks, optical emitter lamps/LEDs, protective optical glass windows, stray-light seals, wheel encoders, and battery packs.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Bottom Support & Deployment Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-surface-container-high flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="font-mono text-xs text-primary-container font-bold uppercase tracking-wider">// END-TO-END PRODUCT SUPPORT</span>
          <h3 className="text-xl sm:text-2xl font-bold text-primary">
            Need Retroreflectometer Calibration, Software Training, or Technical Assistance?
          </h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Every PTS product is backed by preventive maintenance, retroreflectometer calibration, software updates, and dedicated technical support to keep your road survey operations running without downtime.
          </p>
        </div>
        <Link
          to="/contact"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors shadow-md"
        >
          <span className="material-symbols-outlined text-[18px]">support_agent</span>
          <span>Contact Product Engineering</span>
        </Link>
      </div>
    </main>
  );
}
