import React from 'react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-5xl mx-auto flex flex-col gap-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-primary font-bold">PRIVACY POLICY</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          <span>DATA PROTECTION & TELEMETRY GOVERNANCE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm font-mono text-on-surface-variant">
          Effective Date: January 1, 2026 • Last Updated: 2026 • Author: Sahil Yadav
        </p>
      </div>

      {/* Content Sections */}
      <div className="p-5 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high flex flex-col gap-6 sm:gap-8 text-on-surface-variant leading-relaxed text-sm">
        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-primary font-mono">// 1. INTRODUCTION & SCOPE</h2>
          <p>
            This Privacy Policy describes how Perfect Tech Solutions (PTS), authored and maintained by <strong>Sahil Yadav</strong>, collects, processes, protects, and governs personal, technical, and operational information gathered through our web platform, diagnostic portals, and client field service interactions.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-primary font-mono">// 2. INFORMATION WE COLLECT</h2>
          <p>We collect and handle information in two primary categories:</p>
          <ul className="list-disc pl-5 space-y-1 pt-1">
            <li>
              <strong>Direct Inquiries & Support Tickets:</strong> Name, professional title, agency or contractor organization, email address, phone number, and details regarding stalled or scheduled survey equipment.
            </li>
            <li>
              <strong>Engineering Telemetry & Diagnostic Data:</strong> Raw survey binary files (NSV acquisition streams, ELMOD, BAKFAA), laser profilometer elevation streams, deflection basin data, and linear referencing parameters submitted for QA/QC processing and diagnostics.
            </li>
            <li>
              <strong>System Log & Device Data:</strong> IP addresses, browser runtime metrics, and performance telemetry to guarantee uptime of our 24/7 dispatch portals.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-primary font-mono">// 3. PURPOSE OF DATA PROCESSING</h2>
          <p>We process collected data exclusively to:</p>
          <ul className="list-disc pl-5 space-y-1 pt-1">
            <li>Triage and dispatch certified Tier-3 field diagnostic engineers to highway, bridge, and airport survey sites.</li>
            <li>Execute retroreflectometer calibration and equipment diagnostics complying with ASTM E1710, EN 1436, AASHTO R32, and ASTM D4694.</li>
            <li>Compute quarter-car IRI, rutting depth profiles, and back-calculated layer moduli.</li>
            <li>Maintain historical audit trails required by state Departments of Transportation (DOTs) and federal agencies.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-primary font-mono">// 4. DATA SECURITY & CONFIDENTIALITY</h2>
          <p>
            Communications sent through our platform run over HTTPS, and any survey datasets, fault logs, or client project specifications shared with our engineering desk are kept strictly confidential and are never sold, rented, or shared with third-party advertisers.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-primary font-mono">// 5. COOKIES & TRACKING</h2>
          <p>
            Our web platform is a client-side application and does not employ third-party behavioral ad trackers. When you submit a support request via WhatsApp or Email, the details you enter are formatted locally in your browser so you can send them directly to our support team.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-primary font-mono">// 6. CONTACT & DATA GOVERNANCE</h2>
          <p>
            For privacy inquiries, audit trail verification, or data deletion requests, contact our Lead Engineering & Technology Authority:
          </p>
          <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant font-mono text-xs flex flex-col gap-1 mt-2">
            <div>
              <strong className="text-primary">Developed by:</strong>{' '}
              <a
                href="https://skonetechsupport.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold underline decoration-primary-container/50 underline-offset-2 hover:text-primary-container transition-colors"
              >
                Sahil Yadav
              </a>
            </div>
            <div><strong className="text-primary">Organization:</strong> Perfect Tech Solutions (PTS)</div>
            <div><strong className="text-primary">Email:</strong> services@perfecttechsolutions.in</div>
            <div><strong className="text-primary">Mobile:</strong> +91 77330 00834</div>
            <div><strong className="text-primary">Address:</strong> Shikohpur, Sector 77, Gurugram, Haryana 122012</div>
          </div>
        </section>
      </div>
    </main>
  );
}
