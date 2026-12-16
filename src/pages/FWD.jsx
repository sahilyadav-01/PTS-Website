import React from 'react';
import { Link } from 'react-router-dom';

export default function FWD() {
  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-primary font-bold">FALLING WEIGHT DEFLECTOMETER (FWD)</span>
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-secondary font-mono text-xs border border-secondary/30">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span>FALLING WEIGHT DEFLECTOMETER (FWD / HWD)</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
            Complete FWD Equipment Repair, Maintenance &amp; Technical Support Solutions
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
            At Perfect Tech Solutions (PTS), we specialize in the repair, servicing, maintenance, and complete technical support of all brands of Falling Weight Deflectometer (FWD) equipment. We provide comprehensive solutions to ensure the accuracy, reliability, and efficient performance of FWD testing systems used in road and pavement evaluation.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 pt-2">
            <Link to="/contact" className="px-6 py-3 rounded-lg bg-primary-container text-on-primary font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-primary transition-all text-center">
              Request FWD Technical Support
            </Link>
            <Link to="/products#fwd-software" className="px-6 py-3 rounded-lg bg-surface-container-high text-on-surface font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-surface-bright transition-all border border-outline-variant text-center">
              FWD Data Processing Software
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-surface-container-high bg-surface-container-lowest">
          <img alt="Falling Weight Deflectometer trailer deployed on highway pavement with geophone array" className="w-full h-56 sm:h-72 lg:h-80 object-cover" src="/fwd-trailer.jpg" />
        </div>
      </div>

      {/* Overview Section */}
      <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-surface-container-high flex flex-col gap-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">// END-TO-END FWD HARDWARE &amp; SOFTWARE ASSISTANCE</span>
        <p>
          We offer a complete range of FWD-related products and technical services, including the supply of all types of spare parts, sensors, cables, connectors, and electronic components. Our technical expertise covers equipment diagnostics, troubleshooting, hardware repair, component replacement, and system maintenance.
        </p>
        <p>
          We also provide comprehensive FWD software support, including software installation, configuration, troubleshooting, data acquisition support, data processing, and reporting solutions. From hardware to software, we aim to provide complete technical assistance under one roof.
        </p>
      </div>

      {/* Our Specialized Services */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">// FWD CAPABILITIES</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-primary">Our Specialized Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: 'build_circle', title: 'FWD Repair & Maintenance', desc: 'Complete repair, servicing, and maintenance of all brands of FWD equipment.' },
            { icon: 'inventory_2', title: 'Spare Parts Supply', desc: 'Supply of all types of FWD spare parts and replacement components.' },
            { icon: 'sensors', title: 'Sensors & Accessories', desc: 'Supply, testing, repair, and replacement of FWD sensors and related accessories.' },
            { icon: 'cable', title: 'Cable Manufacturing & Repair', desc: 'Custom cable manufacturing, cable assembly, cable repair, and replacement.' },
            { icon: 'settings_input_component', title: 'Connectors & Electronic Components', desc: 'Specialized connectors, wiring, and electronic components for FWD systems.' },
            { icon: 'terminal', title: 'Software Support', desc: 'FWD software installation, configuration, troubleshooting, and technical assistance.' },
            { icon: 'analytics', title: 'Data Processing & Reporting', desc: 'Support for FWD data processing, analysis, and report generation.' },
            { icon: 'troubleshoot', title: 'Technical Troubleshooting', desc: 'Complete hardware and software diagnostics and fault resolution.' },
            { icon: 'fact_check', title: 'Preventive Maintenance', desc: 'Equipment inspection, performance checks, and maintenance support.' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-secondary text-3xl">{item.icon}</span>
                <span className="font-mono text-secondary font-bold text-xs uppercase">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="text-lg font-bold text-primary">{item.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Commitment & Closing Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">// OUR COMMITMENT</span>
          <h2 className="text-2xl font-bold text-primary">Our Commitment</h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            At PTS, we are committed to delivering dependable technical services, quality spare parts, and professional support for FWD equipment. Our goal is to minimize equipment downtime and help customers maintain accurate, consistent, and reliable testing operations.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-surface-container-lowest border-l-4 border-secondary flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-base font-bold text-primary">Perfect Tech Solutions (PTS)</div>
            <div className="text-sm text-primary font-semibold">
              Your Trusted Partner for FWD Repair, Spare Parts, Sensors, Cables &amp; Software Support.
            </div>
            <div className="font-mono text-xs text-secondary font-bold uppercase tracking-wider pt-0.5">
              Complete Solutions. Reliable Performance. Professional Technical Support.
            </div>
          </div>
          <Link to="/contact" className="shrink-0 px-5 py-2.5 rounded bg-secondary text-on-secondary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors">
            Contact FWD Support
          </Link>
        </div>
      </div>
    </main>
  );
}
