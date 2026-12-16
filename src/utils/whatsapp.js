export const WHATSAPP_NUMBER = '917733000834';

/**
 * Build a WhatsApp click-to-chat API URL with a pre-filled UTF-8 message.
 */
export function buildWhatsAppUrl(message) {
  const defaultMessage =
    'Hello Perfect Tech Solutions (PTS), I would like assistance with equipment service, diagnostics, spare parts, or products.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || defaultMessage)}`;
}

/**
 * Format a support/inquiry ticket into a WhatsApp click-to-chat URL.
 */
export function buildTicketWhatsAppUrl({ ticketId, client, email, phone, equipment, priority, description }) {
  const lines = [
    '*PTS Technical Support Request*',
    ticketId ? `Ticket ID: ${ticketId}` : null,
    client ? `Client / Organization: ${client}` : null,
    email ? `Email: ${email}` : null,
    phone ? `Phone: ${phone}` : null,
    equipment ? `Equipment / Product: ${equipment}` : null,
    priority ? `Priority: ${priority}` : null,
    description ? `Details: ${description}` : null,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Format a support/inquiry ticket into plain-text subject & body for email/clipboard.
 */
export function buildTicketEmailContent({ ticketId, client, email, phone, equipment, priority, description }) {
  const subject = `[${ticketId || 'PTS Support'}] ${equipment || 'Technical Support Request'}`;
  const body = [
    'PTS Technical Support Request',
    ticketId ? `Ticket ID: ${ticketId}` : null,
    client ? `Client / Organization: ${client}` : null,
    email ? `Reply Email: ${email}` : null,
    phone ? `Phone: ${phone}` : null,
    equipment ? `Equipment / Product: ${equipment}` : null,
    priority ? `Priority: ${priority}` : null,
    description ? `Details: ${description}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return { to: 'services@perfecttechsolutions.in', subject, body };
}

/**
 * Format a support/inquiry ticket into a mailto URL for email dispatch.
 */
export function buildTicketMailtoUrl(ticketData) {
  const { to, subject, body } = buildTicketEmailContent(ticketData);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Format a support/inquiry ticket into a Gmail web compose URL.
 */
export function buildTicketGmailUrl(ticketData) {
  const { to, subject, body } = buildTicketEmailContent(ticketData);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
