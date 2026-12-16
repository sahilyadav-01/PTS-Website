import React from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface border-t border-surface-container-high">
      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="PTS Logo" width="168" height="56" loading="lazy" decoding="async" className="h-14 w-auto object-contain" />
          </Link>
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm">
            Perfect Tech Solutions (PTS) is the specialized end-to-end technical engineering partner for modern road, pavement, and bridge inspection systems across the complete civil lifecycle.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono text-on-surface-variant">
            <span className="px-2 py-1 rounded bg-surface-container border border-outline-variant">ASTM E1710 / EN 1436</span>
            <span className="px-2 py-1 rounded bg-surface-container border border-outline-variant">IPC-A-610 CLASS 3</span>
            <span className="px-2 py-1 rounded bg-surface-container border border-outline-variant">AASHTO R32</span>
          </div>
          <div className="text-xs font-mono text-primary-container font-semibold pt-1">
            Developed by{' '}
            <a
              href="https://skonetechsupport.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-primary-container/50 underline-offset-2 hover:text-primary transition-colors"
            >
              Sahil Yadav
            </a>
          </div>
        </div>

        {/* Fleet Systems */}
        <div className="flex flex-col gap-3 font-label-md text-label-md">
          <span className="text-primary font-bold uppercase tracking-wider text-xs font-mono">// FLEET SYSTEMS</span>
          <Link to="/nsv" className="text-on-surface-variant hover:text-primary transition-colors">Network Survey Vehicles</Link>
          <Link to="/fwd" className="text-on-surface-variant hover:text-primary transition-colors">Falling Weight Deflectometer</Link>
          <Link to="/mbiu" className="text-on-surface-variant hover:text-primary transition-colors">Mobile Bridge Inspection</Link>
          <Link to="/software-and-data" className="text-on-surface-variant hover:text-primary transition-colors">Software &amp; Data Processing</Link>
          <Link to="/products#retroreflectometer" className="text-on-surface-variant hover:text-primary transition-colors">Retroreflectometer</Link>
          <Link to="/products#fwd-software" className="text-on-surface-variant hover:text-primary transition-colors">FWD Data Processing Software</Link>
          <Link to="/products#spare-parts" className="text-on-surface-variant hover:text-primary transition-colors">Equipment Spare Parts</Link>
        </div>

        {/* Support & Services */}
        <div className="flex flex-col gap-3 font-label-md text-label-md">
          <span className="text-primary font-bold uppercase tracking-wider text-xs font-mono">// SUPPORT & SLAS</span>
          <Link to="/services" className="text-on-surface-variant hover:text-primary transition-colors">All Engineering Services</Link>
          <Link to="/contact" className="text-on-surface-variant hover:text-primary transition-colors">24/7 Field Dispatch</Link>
        </div>

        {/* Contact & Hotline */}
        <div className="flex flex-col gap-3 font-label-md text-label-md">
          <span className="text-primary font-bold uppercase tracking-wider text-xs font-mono">// TECHNICAL DISPATCH</span>
          <div className="text-xs text-on-surface-variant">Mobile / Technical Support:</div>
          <a href="tel:+917733000834" className="text-primary-container font-mono text-sm font-bold hover:underline">
            +91 77330 00834
          </a>
          <div className="text-xs text-on-surface-variant pt-2">Service &amp; Support Email:</div>
          <a href="mailto:services@perfecttechsolutions.in" className="text-xs font-mono text-on-surface hover:text-primary-container hover:underline break-all">
            services@perfecttechsolutions.in
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-700 font-mono text-xs font-bold hover:underline"
          >
            <span className="material-symbols-outlined text-[16px]">chat</span>
            <span>Chat on WhatsApp</span>
          </a>
          <div className="text-xs text-on-surface-variant pt-2">Office Address:</div>
          <div className="text-xs text-on-surface leading-relaxed">
            Shikohpur, Sector 77, Gurugram, Haryana 122012
          </div>
          <span className="text-xs text-on-surface-variant pt-1">Response Guarantee: &lt;2-Hour SLA</span>
        </div>
      </div>

      {/* Copyright Bottom Bar */}
      <div className="w-full bg-surface-container px-4 sm:px-gutter-lg py-4 border-t border-surface-container-high/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-surface-variant text-center sm:text-left">
        <div>
          Copyright © 2026{' '}
          <a
            href="https://skonetechsupport.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold underline decoration-primary-container/40 underline-offset-2 hover:text-primary-container transition-colors"
          >
            Sahil Yadav
          </a>
          . All rights reserved. • Perfect Tech Solutions (PTS)
        </div>
        <div className="flex items-center justify-center sm:justify-end gap-2.5 sm:gap-4 flex-wrap">
          <Link to="/privacy" className="hover:text-primary transition-colors font-medium">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms" className="hover:text-primary transition-colors font-medium">Terms of Service</Link>
          <span>•</span>
          <Link to="/about" className="hover:text-primary transition-colors">Compliance</Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-primary transition-colors">Technical Support</Link>
        </div>
      </div>
    </footer>
  );
}
