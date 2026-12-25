import { siteConfig } from '../config/siteConfig';

/**
 * Strips non-digit characters and builds a valid WhatsApp click-to-chat URL.
 * Returns empty string if no WhatsApp number is configured yet.
 */
export function buildWhatsAppUrl(rawNumber, message = '') {
  const digits = String(rawNumber || siteConfig.contact.whatsappCoordinatorNumber || '').replace(
    /\D/g,
    ''
  );
  if (digits.length < 10) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Builds a Google Maps link using either an explicit configured URL or a safe search query URL.
 */
export function buildGoogleMapsUrl(tuition) {
  if (tuition?.googleMapsUrl && /^https:\/\//i.test(tuition.googleMapsUrl)) {
    return tuition.googleMapsUrl;
  }
  const queryParts = [tuition?.area, tuition?.location, tuition?.city].filter(Boolean);
  const query = queryParts.join(', ');
  return `${siteConfig.maps.searchBaseUrl}${encodeURIComponent(query)}`;
}

/**
 * Human-readable formatted posted date.
 */
export function formatPostedDate(isoDate) {
  if (!isoDate) return 'Recently posted';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getRelativePostedLabel(isoDate) {
  if (!isoDate) return 'Recently posted';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  const diffDays = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return formatPostedDate(isoDate);
}
