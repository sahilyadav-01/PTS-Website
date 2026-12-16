import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, buildTicketWhatsAppUrl } from '../utils/whatsapp';

export default function Contact({ onTicketCreated }) {
  const formRef = useRef(null);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [equipment, setEquipment] = useState('NSV — Network Survey Vehicle');
  const [description, setDescription] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const createTicketPayload = () => {
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitCount = cleanPhone.replace(/\D/g, '').length;
    if (!cleanName || !cleanCompany || !emailRegex.test(cleanEmail)) return null;
    if (cleanPhone && (digitCount < 7 || digitCount > 15)) return null;
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return {
      ticketId: 'PTS-TKT-' + randomNum,
      client: `${cleanName} (${cleanCompany})`,
      email: cleanEmail,
      phone: cleanPhone,
      equipment,
      description: description.trim(),
      isUrgent: urgent,
      _honey: honeypot,
      priority: urgent ? 'URGENT FIELD DISPATCH (PRIORITY 1)' : 'STANDARD SERVICE QUEUE (PRIORITY 2)'
    };
  };

  const resetForm = () => {
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setDescription('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = createTicketPayload();
    if (!payload) return;
    onTicketCreated(payload);
    resetForm();
  };

  const handleWhatsAppSubmit = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    const payload = createTicketPayload();
    if (!payload) return;
    onTicketCreated(payload);
    window.open(buildTicketWhatsAppUrl(payload), '_blank', 'noopener,noreferrer');
    resetForm();
  };

  return (
    <main className="w-full pt-24 pb-20 flex-1 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-primary font-bold">CONTACT & DISPATCH DESK</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Left Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container text-primary font-mono text-xs border border-primary-container/30">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              <span>24/7/365 EMERGENCY RESPONSE HUB</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Field Diagnostic Dispatch Desk
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Need emergency on-site triage, laboratory PCB micro-soldering, custom replacement sensor harnesses, or retroreflectometer calibration? Our senior instrumentation engineers are on active dispatch.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-container text-2xl shrink-0">phone_in_talk</span>
              <div className="min-w-0">
                <div className="font-mono text-xs text-on-surface-variant uppercase">Mobile / Technical Support Hotline</div>
                <a href="tel:+917733000834" className="font-mono text-sm sm:text-base text-primary font-bold hover:text-primary-container hover:underline">
                  +91 77330 00834
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-2xl shrink-0">mail</span>
              <div className="min-w-0">
                <div className="font-mono text-xs text-on-surface-variant uppercase">Service &amp; Support Email</div>
                <a href="mailto:services@perfecttechsolutions.in" className="font-mono text-sm sm:text-base text-secondary font-bold hover:underline break-all">
                  services@perfecttechsolutions.in
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high flex items-center gap-3">
              <span className="material-symbols-outlined text-emerald-600 text-2xl shrink-0">chat</span>
              <div className="min-w-0">
                <div className="font-mono text-xs text-on-surface-variant uppercase">WhatsApp Technical Support</div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm sm:text-base text-emerald-700 font-bold hover:underline inline-flex items-center gap-1.5 break-words"
                >
                  <span>+91 77330 00834 [Chat on WhatsApp]</span>
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-container text-2xl shrink-0">location_on</span>
              <div className="min-w-0">
                <div className="font-mono text-xs text-on-surface-variant uppercase">Office &amp; Service Address</div>
                <div className="text-sm font-semibold text-primary">Shikohpur, Sector 77, Gurugram, Haryana 122012</div>
              </div>
            </div>
          </div>
        </div>

        {/* Support Form Right Column */}
        <div className="lg:col-span-7 p-5 sm:p-8 rounded-2xl bg-surface-container border border-surface-container-high shadow-2xl">
          <h2 className="text-xl font-bold text-primary mb-4">Open Diagnostic Ticket</h2>
          <form ref={formRef} className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="font-mono text-xs text-on-surface-variant uppercase">Your Name *</label>
                <input
                  id="contact-name"
                  required
                  maxLength={80}
                  pattern=".*\S+.*"
                  title="Please enter your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary-container outline-none text-sm"
                  placeholder="e.g. Rajesh Sharma"
                  type="text"
                />
              </div>
              <div>
                <label htmlFor="contact-company" className="font-mono text-xs text-on-surface-variant uppercase">Organization / Department *</label>
                <input
                  id="contact-company"
                  required
                  maxLength={100}
                  pattern=".*\S+.*"
                  title="Please enter your organization"
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary-container outline-none text-sm"
                  placeholder="e.g. NHAI / Highway Engineering Division"
                  type="text"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-email" className="font-mono text-xs text-on-surface-variant uppercase">Email Address *</label>
                <input
                  id="contact-email"
                  required
                  maxLength={120}
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                  title="Please enter a valid email address (e.g. name@company.com)"
                  value={email}
                  onChange={e => setEmail(e.target.value.replace(/\s/g, ''))}
                  className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary-container outline-none text-sm"
                  placeholder="name@company.com"
                  type="email"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="font-mono text-xs text-on-surface-variant uppercase">Direct Contact Phone</label>
                <input
                  id="contact-phone"
                  maxLength={18}
                  inputMode="tel"
                  pattern="^(?:[0-9+\-\s()]{7,18})$"
                  title="Please enter a valid phone number (7 to 15 digits, numbers only)"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/[^0-9+\-\s()]/g, ''))}
                  className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary-container outline-none text-sm"
                  placeholder="+91 77330 00834"
                  type="tel"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-equipment" className="font-mono text-xs text-on-surface-variant uppercase">Target Survey Platform *</label>
              <select
                id="contact-equipment"
                value={equipment}
                onChange={e => setEquipment(e.target.value)}
                className="w-full mt-1 px-3 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary-container outline-none text-sm font-mono"
              >
                <option value="NSV — Network Survey Vehicle">NSV — Network Survey Vehicle (Profilometer, DAQ Sync, Crack Beam)</option>
                <option value="FWD / HWD — Falling Weight Deflectometer">FWD / HWD — Falling Weight Deflectometer (Geophones, Load Cell)</option>
                <option value="MBIU — Mobile Bridge Inspection Unit">MBIU — Mobile Bridge Inspection Unit (Hydraulics, Remote, Booms)</option>
                <option value="Software & Data Processing Pipeline">Software &amp; Data Processing (IRI Calculations, GIS Alignment)</option>
                <option value="Retroreflectometer — Product Inquiry / Calibration">Retroreflectometer (Product Inquiry / Calibration)</option>
                <option value="FWD Data Processing Software — License / Demo">FWD Data Processing Software (License / Demo)</option>
                <option value="Spare Parts Supply — NSV / FWD / MBIU / Retroreflectometer">Spare Parts Supply (NSV / FWD / MBIU / Retroreflectometer)</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-description" className="font-mono text-xs text-on-surface-variant uppercase">Diagnostic Summary / Fault Description</label>
              <textarea
                id="contact-description"
                rows="4"
                maxLength={2000}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe current symptoms, error codes, affected sensors, or immediate project deadlines..."
                className="w-full mt-1 px-3 py-2 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary-container outline-none text-sm"
              ></textarea>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                id="contact-urgent"
                type="checkbox"
                checked={urgent}
                onChange={e => setUrgent(e.target.checked)}
                className="w-4 h-4 accent-error cursor-pointer"
              />
              <label htmlFor="contact-urgent" className="text-xs font-bold text-error cursor-pointer">
                URGENT: Equipment Stalled in Field (Priority 1 Rapid Deployment)
              </label>
            </div>

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="submit"
                className="w-full py-3.5 rounded bg-primary-container text-on-primary font-bold text-sm uppercase tracking-wider hover:bg-primary transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                <span>Submit Support Ticket</span>
              </button>
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="w-full py-3.5 rounded bg-emerald-600 text-white font-bold text-sm uppercase tracking-wider hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
