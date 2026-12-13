import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { buildTicketWhatsAppUrl } from '../utils/whatsapp';

const WORKFLOW_STEPS = [
  { step: 1, name: "Physical Audit", title: "PHYSICAL & CHASSIS TELEMETRY AUDIT", desc: "Engineers perform a full non-destructive evaluation of vehicle mounts, laser glass cleanliness, geophone mechanical seals, and chassis electrical bonding. Every connector is measured with an optical comparator for bent or oxidized pins.", tool: "Fluke 289 TRMS", time: "2.5h AVG" },
  { step: 2, name: "Sensor Baseline", title: "SENSOR LINEARITY & STATIC BASELINE", desc: "Static load verification on load cells and zero-point baseline check for 100Hz displacement lasers against certified quartz reference blocks. Thermal soak testing ensures sensors remain linear between -10°C and +50°C.", tool: "Mitutoyo Optical Flat", time: "3.0h AVG" },
  { step: 3, name: "Dynamic Check", title: "DYNAMIC IMPULSE & AASHTO R32 BENCHMARK", desc: "Falling weight deflectometer drop testing measuring 9 geophones simultaneously across multiple drop heights. Signal diagnostics ensure peak deflections comply with strict AASHTO R32 repeatability thresholds.", tool: "PCB Piezotronics Tower", time: "4.0h AVG" },
  { step: 4, name: "Software Sync", title: "DAQ TELEMETRY & NSV SOFTWARE SYNC", desc: "Verification of high-speed RS-422, CANbus, and Ethernet telemetry channels between in-vehicle DAQ boards and civil survey processing software. Chainage pulse synchronization eliminates distance drift.", tool: "Saleae Logic Pro 16", time: "2.0h AVG" },
  { step: 5, name: "Harness Lab", title: "COMPONENT-LEVEL PCB REPAIR & HARNESSING", desc: "If signal distortion or high noise floors are discovered, boards enter our Class 3 micro-soldering laboratory. Defective SMD passives, op-amps, and damaged MIL-DTL-38999 connectors are rebuilt and potted.", tool: "Hakko FX-100 & Zoom 45X", time: "1-2 Days" },
  { step: 6, name: "Field Sign-off", title: "FINAL HIGHWAY VALIDATION RUN & SIGN-OFF", desc: "The vehicle or unit completes a verified 10-kilometer highway benchmark run. IRI repeatability, rutting depth repeatability, and deflection basin standard deviation are mathematically verified before release.", tool: "Verified Control Loop", time: "3.5h AVG" }
];

export default function Home({ onOpenSpec, onTicketCreated }) {
  // Workflow step
  const [currentStep, setCurrentStep] = useState(1);

  // Support Ticket Form
  const formRef = useRef(null);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [equipment, setEquipment] = useState('NSV — Network Survey Vehicle');
  const [urgent, setUrgent] = useState(false);

  const createTicketPayload = () => {
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    if (!cleanName || !cleanCompany) return null;
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return {
      ticketId: 'PTS-TKT-' + randomNum,
      client: `${cleanName} (${cleanCompany})`,
      equipment,
      isUrgent: urgent,
      priority: urgent ? 'URGENT FIELD DISPATCH (PRIORITY 1)' : 'STANDARD SERVICE QUEUE (PRIORITY 2)'
    };
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const payload = createTicketPayload();
    if (!payload) return;
    onTicketCreated(payload);
    setName('');
    setCompany('');
  };

  const handleWhatsAppSubmit = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    const payload = createTicketPayload();
    if (!payload) return;
    onTicketCreated(payload);
    window.open(buildTicketWhatsAppUrl(payload), '_blank', 'noopener,noreferrer');
    setName('');
    setCompany('');
  };

  const selectedWorkflow = WORKFLOW_STEPS.find(s => s.step === currentStep) || WORKFLOW_STEPS[0];

  return (
    <div className="w-full">
      {/* =========================================================================
           HERO & LIVE HUD TELEMETRY SECTION
           ========================================================================= */}
      <section className="relative w-full px-4 sm:px-gutter-lg pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-surface-container-lowest border-b border-surface-container-high" id="home">
        <div className="absolute inset-0 pointer-events-none opacity-20 grid-pattern"></div>

        <div className="relative max-w-7xl mx-auto flex flex-col gap-space-xl">
          {/* Hero Main Content */}
          <div className="flex flex-col gap-space-md max-w-4xl">
            <div className="inline-flex items-center gap-2 self-start px-space-md py-1.5 rounded-xl sm:rounded-full bg-surface-container-high font-label-md text-label-md text-primary tracking-wide border border-primary-container/30">
              <span className="material-symbols-outlined text-[16px] text-primary-container">precision_manufacturing</span>
              <span>We repair all types of NSVs, FWDs, MBIUs, and retroreflectometers.</span>
            </div>

            <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl text-primary font-extrabold tracking-tight leading-tight">
              Complete Technical Solutions for Survey & Inspection Equipment
            </h1>

            <p className="font-headline-sm text-lg sm:text-xl text-secondary font-medium tracking-wide">
              Diagnostics • Maintenance • Technical Support • Genuine Spare Parts
            </p>

            <p className="font-body-lg text-base sm:text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
              Perfect Tech Solutions (PTS) is the specialized technical service provider for modern road, pavement, and bridge inspection equipment—delivering equipment diagnostics, preventive maintenance, software support, genuine replacement spare parts, and retroreflectometer calibration for NSV, FWD, MBIU, and Retroreflectometer fleets.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
              <a
                className="inline-flex items-center gap-space-sm px-space-xl py-3.5 rounded bg-primary-container text-on-primary font-label-lg text-label-lg font-bold uppercase tracking-wider shadow-lg hover:bg-primary transition-all hover:scale-[1.02]"
                href="#support-request-form"
              >
                <span className="material-symbols-outlined text-[20px]">build_circle</span>
                <span>Request Technical Support</span>
                <span className="w-2 h-2 rounded-full bg-on-primary animate-pulse"></span>
              </a>
              <Link
                className="inline-flex items-center gap-space-sm px-space-lg py-3.5 rounded bg-surface-container-high text-on-surface font-label-lg text-label-lg uppercase tracking-wider hover:bg-surface-bright hover:text-primary transition-colors border border-outline-variant"
                to="/services"
              >
                <span className="material-symbols-outlined text-[20px]">handyman</span>
                <span>Explore All Services</span>
              </Link>
              <button
                onClick={() => onOpenSpec('nsv')}
                className="inline-flex items-center gap-1.5 px-space-md py-3.5 rounded bg-surface-container-low text-secondary font-label-md text-label-md uppercase tracking-wider hover:bg-surface-container border border-secondary/30 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">menu_book</span>
                <span>Technical Specs</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
           CORE SERVICES SHOWCASE (STREAMLINED HOME OVERVIEW)
           ========================================================================= */}
      <section className="w-full px-4 sm:px-gutter-lg py-margin-lg bg-surface border-b border-surface-container-high" id="services-overview">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div>
              <span className="font-label-md text-label-md text-primary-container uppercase font-mono tracking-widest">// SPECIALIZED FLEET DIVISIONS</span>
              <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                Specialized Diagnostic & Maintenance Engineering
              </h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-1 text-primary-container hover:text-primary font-mono text-xs uppercase font-bold">
              <span>View Full Service Catalog</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Division 1: NSV */}
            <div className="p-6 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-4 hover:border-primary-container/50 transition-all shadow-sm group">
              <div className="flex flex-col gap-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-surface-container-high">
                  <img src="/nsv-vehicle.jpg" alt="Network Survey Vehicle" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-primary-container/10 text-primary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">directions_car</span>
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">AASHTO M328</span>
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-primary-container transition-colors">
                  Network Survey Vehicles (NSV)
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Laser profilometers, transverse crack mapping, DAQ software sync, DGPS drift correction, and in-chassis telemetry bus diagnostics.
                </p>
              </div>
              <Link to="/nsv" className="inline-flex items-center gap-1 text-primary-container font-mono text-xs font-bold uppercase mt-2">
                <span>Explore NSV Engineering</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>

            {/* Division 2: FWD */}
            <div className="p-6 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-4 hover:border-secondary/50 transition-all shadow-sm group">
              <div className="flex flex-col gap-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-surface-container-high">
                  <img src="/fwd-trailer.jpg" alt="Falling Weight Deflectometer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">vertical_align_bottom</span>
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">ASTM D4694</span>
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                  Falling Weight Deflectometers (FWD)
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Geophone sensor array servicing, impulse load cell diagnostics, hydraulic drop catch maintenance, and layer moduli back-calculation.
                </p>
              </div>
              <Link to="/fwd" className="inline-flex items-center gap-1 text-secondary font-mono text-xs font-bold uppercase mt-2">
                <span>Explore FWD Solutions</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>

            {/* Division 3: MBIU */}
            <div className="p-6 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-4 hover:border-tertiary-container/50 transition-all shadow-sm group">
              <div className="flex flex-col gap-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-surface-container-high">
                  <img src="/mbiu-unit.jpg" alt="Mobile Bridge Inspection Unit" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-tertiary-container/10 text-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">construction</span>
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">SIL-3 COMPLIANT</span>
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-tertiary-container transition-colors">
                  Mobile Bridge Inspection (MBIU)
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Electro-hydraulic proportional valve servicing, frequency-hopping radio remote links, and under-bridge boom safety interlocks.
                </p>
              </div>
              <Link to="/mbiu" className="inline-flex items-center gap-1 text-tertiary-container font-mono text-xs font-bold uppercase mt-2">
                <span>Explore MBIU Systems</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>

            {/* Division 4: Software */}
            <div className="p-6 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-4 hover:border-primary-container/50 transition-all shadow-sm group">
              <div className="flex flex-col gap-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-surface-container-high">
                  <img src="/software-dashboard.jpg" alt="Civil Survey Software and Data Processing" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-primary-container/10 text-primary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">analytics</span>
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">QA/QC AUDIT RIGOR</span>
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-primary-container transition-colors">
                  Software & Data Processing
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Developed by{' '}
                  <a
                    href="https://skonetechsupport.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold underline decoration-primary-container/50 underline-offset-2 hover:text-primary-container transition-colors"
                  >
                    S&apos;KOne Tech Support
                  </a>{' '}
                  — quarter-car IRI calculation, rut profile filtering, BELLS3 temperature normalization, and GIS shapefile integration.
                </p>
              </div>
              <Link to="/software-and-data" className="inline-flex items-center gap-1 text-primary-container font-mono text-xs font-bold uppercase mt-2">
                <span>View Software Pipeline</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>

            {/* Division 5: Retroreflectometer */}
            <div className="p-6 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-4 hover:border-secondary/50 transition-all shadow-sm group">
              <div className="flex flex-col gap-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-surface-container-high">
                  <img src="/retroreflectometer.jpg" alt="Retroreflectometer Road Marking Calibration" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">ASTM E1710 / EN 1436</span>
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                  Retroreflectometers
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Optical geometry verification, R<sub>L</sub> &amp; Q<sub>d</sub> reference calibration, preventive maintenance, and field support for road &amp; sign units.
                </p>
              </div>
              <Link to="/retroreflectometer" className="inline-flex items-center gap-1 text-secondary font-mono text-xs font-bold uppercase mt-2">
                <span>Explore Retroreflectometer Service</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>

            {/* Support CTA card */}
            <div className="p-6 rounded-2xl bg-surface-container-high border border-primary-container/30 flex flex-col justify-between gap-4 shadow-sm group">
              <div className="flex flex-col gap-3">
                <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-surface-container-high">
                  <img src="/field-support.jpg" alt="24/7 Technical Support & Dispatch Team" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="font-mono text-xs text-primary-container font-bold uppercase">// 24/7 DISPATCH</div>
                <h3 className="text-lg font-bold text-primary">Need Urgent Field Support?</h3>
                <p className="text-sm text-on-surface-variant">
                  Our emergency mobile engineering vans deploy nationwide with loaner DAQ boards and replacement cable sets.
                </p>
              </div>
              <a href="#support-request-form" className="px-4 py-2.5 rounded bg-primary-container text-on-primary font-bold text-xs uppercase text-center hover:bg-primary transition-colors">
                Transmit Diagnostic Ticket
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
           INTERACTIVE 6-STAGE DIAGNOSTIC PROTOCOL WORKFLOW
           ========================================================================= */}
      <section className="w-full px-4 sm:px-gutter-lg py-margin-lg bg-surface border-b border-surface-container-high">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-md text-label-md text-primary-container uppercase font-mono tracking-widest">// SYSTEMATIC METHODOLOGY</span>
            <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
              6-Stage Diagnostic & Field Protocol Workflow
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Every piece of diagnostic equipment undergoes our rigorous laboratory-to-field qualification cycle to guarantee absolute repeatability.
            </p>
          </div>

          {/* Stepper Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {WORKFLOW_STEPS.map((ws) => (
              <button
                key={ws.step}
                onClick={() => setCurrentStep(ws.step)}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  currentStep === ws.step
                    ? "bg-surface-container-highest border-primary-container shadow-md"
                    : "bg-surface-container border-surface-container-high hover:bg-surface-container-low"
                }`}
              >
                <span className="font-mono text-xs text-secondary font-bold">0{ws.step}</span>
                <span className="text-xs font-bold text-primary leading-tight">{ws.name}</span>
              </button>
            ))}
          </div>

          {/* Dynamic Workflow Detail Box */}
          <div className="p-space-lg rounded-xl bg-surface-container border border-primary-container/30 flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-primary-container font-bold text-label-sm uppercase">STAGE 0{selectedWorkflow.step} PROTOCOL</span>
              <span className="text-outline">/</span>
              <span className="text-primary font-bold">{selectedWorkflow.title}</span>
            </div>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              {selectedWorkflow.desc}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
           OEM & REPLACEMENT SPARE PARTS SUPPLY
           ========================================================================= */}
      <section className="w-full px-4 sm:px-gutter-lg py-margin-lg bg-surface border-b border-surface-container-high" id="spare-parts">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div>
              <span className="font-label-md text-label-md text-primary-container uppercase font-mono tracking-widest">// GENUINE &amp; REPLACEMENT COMPONENTS</span>
              <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                Spare Parts Supply for All Survey &amp; Inspection Machines
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">
                Minimize survey downtime with tested replacement sensors, hydraulic valves, optical assemblies, reference blocks, and field harnesses for all supported platforms.
              </p>
            </div>
            <Link to="/products#spare-parts" className="inline-flex items-center gap-1 text-primary-container hover:text-primary font-mono text-xs uppercase font-bold shrink-0">
              <span>View Full Spare Parts Catalog</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="w-9 h-9 rounded-lg bg-primary-container/10 text-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">directions_car</span>
                </span>
                <h3 className="font-bold text-primary text-base">NSV Spare Parts</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  100Hz laser profilometer sensors, optical DMI wheel encoders, GNSS/IMU antennas, camera trigger modules &amp; shielded harness cables.
                </p>
              </div>
              <Link to="/contact" className="text-primary-container font-mono text-xs font-bold uppercase inline-flex items-center gap-1 hover:underline">
                <span>Request NSV Parts</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="w-9 h-9 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">vertical_align_bottom</span>
                </span>
                <h3 className="font-bold text-primary text-base">FWD / HWD Spare Parts</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Seismic geophone transducers, dynamic load cells, rubber impact buffers, hydraulic catch seals, solenoid valves &amp; lift cylinders.
                </p>
              </div>
              <Link to="/contact" className="text-secondary font-mono text-xs font-bold uppercase inline-flex items-center gap-1 hover:underline">
                <span>Request FWD Parts</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="w-9 h-9 rounded-lg bg-tertiary-container/10 text-tertiary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">construction</span>
                </span>
                <h3 className="font-bold text-primary text-base">MBIU Spare Parts</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Proportional hydraulic valves, wireless remote transmitters, safety limit &amp; tilt switches, e-stop relays &amp; high-pressure hose kits.
                </p>
              </div>
              <Link to="/contact" className="text-tertiary-container font-mono text-xs font-bold uppercase inline-flex items-center gap-1 hover:underline">
                <span>Request MBIU Parts</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <span className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">visibility</span>
                </span>
                <h3 className="font-bold text-primary text-base">Retroreflectometer Parts</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Reference calibration blocks, optical emitter lamps, stray-light protective seals, distance encoder wheels, batteries &amp; field chargers.
                </p>
              </div>
              <Link to="/contact" className="text-sky-600 font-mono text-xs font-bold uppercase inline-flex items-center gap-1 hover:underline">
                <span>Request Retro Parts</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
           TECHNICAL SUPPORT & FIELD DISPATCH FORM
           ========================================================================= */}
      <section className="w-full px-4 sm:px-gutter-lg py-margin-lg bg-surface-container-lowest border-b border-surface-container-high" id="support-request-form">
        <div className="max-w-3xl mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col gap-space-xs text-center">
            <span className="font-label-md text-label-md text-tertiary-container uppercase font-mono tracking-widest">// 24/7 TECHNICAL DISPATCH</span>
            <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
              Submit Diagnostic Support Ticket
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Fill out your vehicle or equipment issue details. Our Tier-3 engineers respond within 2 hours.
            </p>
          </div>

          <form ref={formRef} onSubmit={handleFormSubmit} className="p-6 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col gap-4 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-mono text-on-surface-variant">Engineer / Contact Name *</label>
                <input
                  type="text"
                  required
                  pattern=".*\S+.*"
                  title="Please enter your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                  className="p-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-sm focus:outline-none focus:border-primary-container"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-mono text-on-surface-variant">Company / Authority *</label>
                <input
                  type="text"
                  required
                  pattern=".*\S+.*"
                  title="Please enter your organization"
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  placeholder="e.g. NHAI / Highway Infra Pvt. Ltd."
                  className="p-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-sm focus:outline-none focus:border-primary-container"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-mono text-on-surface-variant">Target Equipment Platform *</label>
              <select
                value={equipment}
                onChange={e => setEquipment(e.target.value)}
                className="p-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-sm focus:outline-none focus:border-primary-container"
              >
                <option value="NSV — Network Survey Vehicle">NSV — Network Survey Vehicle</option>
                <option value="FWD / HWD — Falling Weight Deflectometer">FWD / HWD — Falling Weight Deflectometer</option>
                <option value="MBIU — Mobile Bridge Inspection Unit">MBIU — Mobile Bridge Inspection Unit</option>
                <option value="Civil Software / Survey Data Pipeline">Civil Software / Survey Data Pipeline</option>
                <option value="Retroreflectometer — Product Inquiry / Calibration">Retroreflectometer (Product Inquiry / Calibration)</option>
                <option value="FWD Data Processing Software — License / Demo">FWD Data Processing Software (License / Demo)</option>
                <option value="Spare Parts Supply — NSV / FWD / MBIU / Retroreflectometer">Spare Parts Supply (NSV / FWD / MBIU / Retroreflectometer)</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="urgent-box"
                checked={urgent}
                onChange={e => setUrgent(e.target.checked)}
                className="w-4 h-4 accent-error cursor-pointer"
              />
              <label htmlFor="urgent-box" className="text-xs font-bold text-error cursor-pointer">
                URGENT: Equipment Stalled in Field (Priority 1 Rapid Deployment)
              </label>
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="submit"
                className="w-full py-3.5 rounded bg-primary-container text-on-primary font-bold text-sm uppercase tracking-wider hover:bg-primary transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                <span>Transmit Diagnostic Ticket</span>
              </button>
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="w-full py-3.5 rounded bg-emerald-600 text-white font-bold text-sm uppercase tracking-wider hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
