import React, { useEffect, useState } from 'react';
import {
  buildTicketWhatsAppUrl,
  buildTicketMailtoUrl,
  buildTicketGmailUrl,
  buildTicketEmailContent,
  sendTicketEmailDirect,
} from '../utils/whatsapp';
import { checkRateLimit, recordSubmission } from '../utils/rateLimit';

export default function TicketModal({ ticketData, onClose }) {
  const [emailStatus, setEmailStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error' | 'rate_limited'
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!ticketData) {
      setEmailStatus('idle');
      setStatusMessage('');
      setCopied(false);
      return;
    }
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
    const cleanup = () => {
      document.body.classList.remove('printing-ticket');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    // Fallback for browsers that do not fire afterprint reliably
    setTimeout(cleanup, 1500);
  };

  const handleEmailClick = async () => {
    if (emailStatus === 'sending') return;

    const limit = checkRateLimit();
    if (!limit.allowed) {
      setEmailStatus('rate_limited');
      setStatusMessage(limit.reason);
      return;
    }

    setEmailStatus('sending');
    setStatusMessage('');
    try {
      await sendTicketEmailDirect(ticketData);
      recordSubmission();
      setEmailStatus('sent');
      setStatusMessage('Ticket emailed directly to services@perfecttechsolutions.in.');
    } catch (err) {
      setEmailStatus('error');
      setStatusMessage(
        err?.message || 'Direct email service unavailable. Use Mail App, Gmail, or Copy below.'
      );
    }
  };

  const handleCopyTicket = async () => {
    const { to, subject, body } = buildTicketEmailContent(ticketData);
    const fullText = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for browsers without clipboard permission
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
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

          {emailStatus === 'sent' && (
            <div className="no-print p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
              <span className="material-symbols-outlined text-[18px] text-emerald-600 shrink-0">mark_email_read</span>
              <div className="leading-relaxed">
                <span className="font-bold">{statusMessage}</span>
                <span className="block text-emerald-700 mt-0.5">
                  Our engineering team will respond within 2 hours.
                </span>
              </div>
            </div>
          )}

          {emailStatus === 'rate_limited' && (
            <div className="no-print p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
              <span className="material-symbols-outlined text-[18px] text-amber-600 shrink-0">hourglass_top</span>
              <div className="font-semibold leading-relaxed">{statusMessage}</div>
            </div>
          )}

          {emailStatus === 'error' && (
            <div className="no-print p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex flex-col gap-2.5 text-xs">
              <div className="text-sky-900 font-semibold leading-snug">
                {statusMessage} Send to{' '}
                <span className="font-mono font-bold">services@perfecttechsolutions.in</span>:
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={buildTicketMailtoUrl(ticketData)}
                  className="px-3 py-1.5 rounded bg-white text-sky-700 border border-sky-300 hover:bg-sky-100 font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">mail</span>
                  <span>Mail App</span>
                </a>
                <a
                  href={buildTicketGmailUrl(ticketData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded bg-white text-sky-700 border border-sky-300 hover:bg-sky-100 font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                  <span>Open in Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyTicket}
                  className="px-3 py-1.5 rounded bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">{copied ? 'check' : 'content_copy'}</span>
                  <span>{copied ? 'Copied!' : 'Copy Ticket & Email'}</span>
                </button>
              </div>
            </div>
          )}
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
            <button
              type="button"
              onClick={handleEmailClick}
              disabled={emailStatus === 'sending'}
              className="px-3.5 py-2.5 sm:py-2 rounded bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">
                {emailStatus === 'sending' ? 'sync' : emailStatus === 'sent' ? 'check_circle' : 'mail'}
              </span>
              <span>
                {emailStatus === 'sending' ? 'Sending...' : emailStatus === 'sent' ? 'Email Sent' : 'Send via Email'}
              </span>
            </button>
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
