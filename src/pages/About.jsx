import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-primary font-bold">ABOUT US</span>
      </div>

      {/* Header Section */}
      <div className="flex flex-col gap-4">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          <span>ABOUT PERFECT TECH SOLUTIONS (PTS)</span>
        </div>
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
          Complete Technical Solutions for Network Survey Vehicles &amp; Road Inspection Equipment
        </h1>
        <p className="text-base sm:text-lg text-on-surface-variant max-w-4xl leading-relaxed">
          At Perfect Tech Solutions (PTS), we specialize in the repair, maintenance, servicing, and technical support of all brands of Network Survey Vehicles (NSV) and road inspection equipment. We provide comprehensive solutions to ensure the reliable, accurate, and efficient operation of specialized survey systems.
        </p>
      </div>

      {/* About PTS Overview */}
      <div className="bg-surface-container-lowest p-5 sm:p-8 rounded-2xl border border-surface-container-high flex flex-col gap-5">
        <span className="font-mono text-xs text-primary-container font-bold uppercase tracking-wider">// END-TO-END HARDWARE, CABLE &amp; SOFTWARE SUPPORT</span>
        <div className="flex flex-col gap-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
          <p>
            Our expertise covers complete hardware and software support, including electronic systems, sensors, controllers, data acquisition systems, and specialized equipment components.
          </p>
          <p>
            We also specialize in custom cable manufacturing, cable repair, cable replacement, and the supply of all types of specialized cables, connectors, and spare parts used in road survey and inspection equipment.
          </p>
          <p>
            Our software services include installation, configuration, troubleshooting, technical support, data processing, and reporting solutions for survey equipment. We aim to provide complete end-to-end technical assistance, from hardware diagnostics to software and data management.
          </p>
        </div>
      </div>

      {/* Meet Our Director */}
      <section className="rounded-2xl bg-gradient-to-br from-surface-container-low via-surface to-secondary-container/25 border border-surface-container-high p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-container/70 text-on-secondary-container font-mono text-xs font-semibold border border-primary-container/20">
              <span className="w-2 h-2 rounded-full bg-primary-container"></span>
              <span>MEET OUR DIRECTOR</span>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight leading-tight">
                Leadership Behind Our Excellence
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-base sm:text-lg font-bold text-primary">Mr. Bhagwan Singh</span>
                <span className="hidden sm:inline text-outline">|</span>
                <span className="font-mono text-xs font-bold text-secondary uppercase tracking-wider">
                  DIRECTOR – PERFECT TECH SOLUTIONS
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              With extensive hands-on industry experience across road survey instrumentation and infrastructure inspection technologies, <strong className="font-semibold text-primary">Mr. Bhagwan Singh</strong> leads Perfect Tech Solutions (PTS) with a deep foundation in technical engineering, equipment diagnostics, and operational excellence. Under his leadership, PTS delivers dependable repair, calibration, custom cabling, spare parts, and software support for NSV, FWD, MBIU, and Retroreflectometer fleets—driven by an unwavering commitment to customer satisfaction.
            </p>

            {/* Message from the Director Quote Card */}
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container-high border-l-4 border-l-primary-container p-5 sm:p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-secondary uppercase tracking-wider">
                <span className="material-symbols-outlined text-primary-container text-[20px]">format_quote</span>
                <span>MESSAGE FROM THE DIRECTOR</span>
              </div>
              <blockquote className="text-sm sm:text-base italic text-on-surface-variant leading-relaxed">
                &ldquo;In infrastructure survey and inspection, precision and uptime are non-negotiable. At Perfect Tech Solutions, our focus goes beyond fixing equipment—we combine quality engineering, continuous innovation, and reliable technical support to earn long-term trust. Every solution we deliver is built around keeping our clients&apos; operations accurate, uninterrupted, and future-ready.&rdquo;
              </blockquote>
              <div className="pt-3 border-t border-surface-container-high flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-bold text-primary">Mr. Bhagwan Singh</span>
                <span className="font-mono text-xs text-secondary font-medium">Director – Perfect Tech Solutions</span>
              </div>
            </div>

            {/* Core Leadership Pillars */}
            <div className="flex flex-wrap gap-3 pt-1">
              {[
                { icon: 'verified', label: 'Quality Service' },
                { icon: 'lightbulb', label: 'Technical Innovation' },
                { icon: 'handshake', label: 'Long-Term Trust' },
              ].map((pillar) => (
                <div
                  key={pillar.label}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-xs sm:text-sm font-semibold text-primary shadow-sm"
                >
                  <span className="material-symbols-outlined text-secondary text-[19px]">{pillar.icon}</span>
                  <span>{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Director Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-surface-container-lowest p-3 sm:p-4 rounded-2xl border border-surface-container-high shadow-lg">
              <div className="rounded-xl overflow-hidden bg-surface-container-low">
                <img
                  src="/director-bhagwan-singh.jpg"
                  alt="Mr. Bhagwan Singh - Director, Perfect Tech Solutions"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 rounded-xl bg-primary text-on-primary px-4 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-base sm:text-lg leading-tight">Mr. Bhagwan Singh</div>
                  <div className="font-mono text-[11px] tracking-wider text-inverse-primary uppercase mt-0.5">
                    DIRECTOR – PERFECT TECH SOLUTIONS
                  </div>
                </div>
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-inverse-primary text-[20px]">workspace_premium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Key Services */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-primary-container font-bold uppercase tracking-wider">// CORE CAPABILITIES</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-primary">Our Key Services</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: 'directions_car', text: 'Repair and maintenance of all brands of Network Survey Vehicles (NSV).' },
            { icon: 'engineering', text: 'Complete technical support for NSV, FWD, MBIU, and other road inspection equipment.' },
            { icon: 'inventory_2', text: 'Supply of all types of spare parts and equipment components.' },
            { icon: 'cable', text: 'Custom cable manufacturing and specialized cable assembly.' },
            { icon: 'build', text: 'Cable repair, replacement, and testing.' },
            { icon: 'settings_input_component', text: 'Specialized connectors, wiring, and electronic components.' },
            { icon: 'memory', text: 'Hardware diagnostics, sensor, controller, and PCB repairs.' },
            { icon: 'terminal', text: 'Software installation, configuration, troubleshooting, and technical support.' },
            { icon: 'analytics', text: 'NSV and FWD data processing software support.' },
            { icon: 'assessment', text: 'Survey data processing, analysis, and reporting support.' },
            { icon: 'fact_check', text: 'Preventive maintenance, inspection, and equipment troubleshooting.' },
            { icon: 'support_agent', text: 'On-site and remote technical assistance.' },
          ].map((service, idx) => (
            <div key={idx} className="p-5 rounded-xl bg-surface-container border border-surface-container-high flex items-start gap-3">
              <span className="material-symbols-outlined text-primary-container text-[22px] shrink-0 mt-0.5">{service.icon}</span>
              <span className="text-sm text-on-surface leading-relaxed">{service.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Our Mission & Why Choose PTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 p-5 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-primary-container font-bold uppercase tracking-wider">// OUR MISSION</span>
            <h2 className="text-2xl font-bold text-primary">Our Mission</h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Our mission is to deliver reliable, cost-effective, and professional technical solutions for road survey and infrastructure inspection equipment. We are committed to minimizing equipment downtime through quality repairs, dependable spare parts, customized cable solutions, and comprehensive hardware and software support.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-surface-container-lowest border-l-4 border-primary-container text-sm font-semibold text-primary leading-relaxed">
            Perfect Tech Solutions (PTS) – Your Complete Partner for Equipment Repair, Software Support, Custom Cables &amp; Spare Parts.
          </div>
        </div>

        <div className="lg:col-span-6 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest border border-surface-container-high flex flex-col gap-4">
          <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">// THE PTS ADVANTAGE</span>
          <h2 className="text-2xl font-bold text-primary">Why Choose PTS?</h2>
          <ul className="flex flex-col gap-3 text-sm sm:text-base text-on-surface-variant">
            {[
              'Expertise in multiple brands of survey equipment.',
              'Complete hardware and software solutions.',
              'Customized cable and connector solutions.',
              'Quality spare parts and technical components.',
              'Reliable troubleshooting and repair services.',
              'Customer-focused technical support.',
            ].map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">check_circle</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 mt-auto">
            <Link to="/services" className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors text-center">
              Explore Our Services
            </Link>
            <Link to="/contact" className="px-5 py-2.5 rounded-lg bg-surface-container-high text-on-surface font-bold text-xs uppercase tracking-wider hover:bg-surface-bright transition-colors border border-outline-variant text-center">
              Contact Engineering Team
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
