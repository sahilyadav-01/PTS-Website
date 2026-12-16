import React, { useEffect } from 'react';
import { buildTicketWhatsAppUrl, buildTicketMailtoUrl } from '../utils/whatsapp';

export default function TicketModal({ ticketData, onClose }) {
  useEffect(() => {
    if (!ticketData) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [ticketData, onClose]);

  if (!ticketData) return null;

  const handlePrint = () => {
    document.body.classList.add('printing-ticket');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-ticket'), 250);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="printable-ticket"
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-surface-container-high overflow-hidden flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-surface-container-low border-b border-surface-container-high flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-primary-container/20 text-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">check_circle</span>
            </span>
            <div>
              <span className="font-mono text-xs text-primary-container font-bold">{ticketData.ticketId}</span>
              <h3 id="ticket-modal-title" className="text-lg font-bold text-primary">Diagnostic Ticket Ready</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ticket modal"
            className="no-print w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Ticket Details */}
        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-4 text-sm">
          <p className="text-on-surface-variant leading-relaxed">
            Your diagnostic support ticket summary has been generated. Send it directly via <strong>WhatsApp</strong> or <strong>Email</strong> below so our engineering team receives your request immediately.
          </p>

          <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high flex flex-col gap-2 font-mono text-xs">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-3 border-b border-surface-container-high/60 pb-1.5">
              <span className="text-on-surface-variant shrink-0">Client Name / Co:</span>
              <span className="text-primary font-bold sm:text-right break-words">{ticketData.client}</span>
            </div>
            {ticketData.email && (
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-3 border-b border-surface-container-high/60 pb-1.5">
                <span className="text-on-surface-variant shrink-0">Email:</span>
                <span className="text-primary font-bold sm:text-right break-all">{ticketData.email}</span>
              </div>
            )}
            {ticketData.phone && (
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-3 border-b border-surface-container-high/60 pb-1.5">
                <span className="text-on-surface-variant shrink-0">Phone:</span>
                <span className="text-primary font-bold sm:text-right">{ticketData.phone}</span>
              </div>
            )}
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-3 border-b border-surface-container-high/60 pb-1.5">
              <span className="text-on-surface-variant shrink-0">Target Equipment:</span>
              <span className="text-secondary font-bold sm:text-right break-words">{ticketData.equipment}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-3 border-b border-surface-container-high/60 pb-1.5">
              <span className="text-on-surface-variant shrink-0">Priority Tier:</span>
              <span className={`${ticketData.isUrgent ? 'text-error' : 'text-primary-container'} font-bold sm:text-right`}>
                {ticketData.priority}
              </span>
            </div>
            {ticketData.description && (
              <div className="flex flex-col gap-1 border-b border-surface-container-high/60 pb-1.5">
                <span className="text-on-surface-variant">Fault Summary:</span>
                <span className="text-primary whitespace-pre-wrap break-words">{ticketData.description}</span>
              </div>
            )}
            <div className="flex justify-between pt-0.5">
              <span className="text-on-surface-variant">Response Target:</span>
              <span className="text-primary font-bold">&lt; 2 Hours</span>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="no-print p-4 bg-surface-container-low border-t border-surface-container-high flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2">
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2">
            <a
              href={buildTicketWhatsAppUrl(ticketData)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2.5 sm:py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">chat</span>
              <span>Send via WhatsApp</span>
            </a>
            <a
              href={buildTicketMailtoUrl(ticketData)}
              className="px-3.5 py-2.5 sm:py-2 rounded bg-sky-600 text-white hover:bg-sky-700 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">mail</span>
              <span>Send via Email</span>
            </a>
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-2.5 sm:py-2 rounded bg-surface-container-high text-on-surface hover:text-primary font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-outline-variant transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">print</span>
              <span>Print</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 sm:py-2 rounded bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider hover:bg-primary transition-colors text-center"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
