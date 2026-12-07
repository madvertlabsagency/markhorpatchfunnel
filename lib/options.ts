import { withBase } from './base';
// Funnel choices shared by the client form, the server validator and the PDF.
// Copy rule: no em dashes or en dashes; use "to" for ranges.

// Patch styles Markhor Patches makes (markhorpatches.com). Photos are Markhor's own product shots.
export const PATCH_TYPES = [
  { key: 'emb', label: 'Embroidered', img: withBase('/assets/types/embroidered.webp'), desc: 'Classic raised thread with real texture and depth.' },
  { key: 'puf', label: '3D Puff', img: withBase('/assets/types/puff.webp'), desc: 'Raised 3D embroidered lettering that stands off the fabric.' },
  { key: 'pvc', label: 'PVC', img: withBase('/assets/types/pvc.webp'), desc: 'Soft molded rubber that is waterproof and built tough.' },
  { key: 'wov', label: 'Woven', img: withBase('/assets/types/woven.webp'), desc: 'Fine thread for crisp detail and small text.' },
  { key: 'che', label: 'Chenille', img: withBase('/assets/types/chenille.webp'), desc: 'Fuzzy, varsity style texture for letterman jackets and streetwear.' },
  { key: 'lea', label: 'Leather', img: withBase('/assets/types/leather.webp'), desc: 'Debossed or laser engraved for a premium label.' },
  { key: 'sub', label: 'Printed', img: withBase('/assets/types/printed.webp'), desc: 'Full color dye sublimation for photos and gradients.' },
  { key: 'sil', label: 'Silicone', img: withBase('/assets/types/silicone.webp'), desc: 'Flexible molded silicone with a soft, modern finish.' },
  { key: 'uns', label: 'Not sure', img: '', desc: '' },
] as const;

export const QUANTITIES = ['10 to 24', '25 to 49', '50 to 99', '100 to 249', '250 to 499', '500 to 999', '1,000+', 'Not sure yet'] as const;

export const BACKINGS = [
  { label: 'Sew on', desc: 'Stitched in place' },
  { label: 'Iron on', desc: 'Heat applied' },
  { label: 'Velcro', desc: 'Hook and loop' },
  { label: 'Adhesive', desc: 'Peel and stick' },
  { label: 'Safety pin', desc: 'Pinned, removable' },
  { label: 'No backing', desc: 'Plain back' },
  { label: 'Not sure', desc: 'We will recommend' },
] as const;

export const DEADLINES = ['ASAP', 'Within 2 weeks', 'Within 1 month', '1 to 2 months', 'Just exploring', 'Specific deadline'] as const;

export const CONTACT_METHODS = ['WhatsApp', 'Phone', 'SMS', 'Email'] as const;

export const ARTWORK_EXTENSIONS = ['png', 'jpg', 'jpeg', 'pdf', 'ai', 'eps', 'svg'] as const;

export const ARTWORK_MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  pdf: 'application/pdf',
  ai: 'application/postscript',
  eps: 'application/postscript',
  svg: 'image/svg+xml',
};

export const DEFAULT_MAX_MB = 25;

// Everything that names the business lives here. Fields left empty are hidden on the page,
// in emails and in the quote PDF. The client gave +1 (365) 298-4805 for phone and WhatsApp; Vercel settings
// can override it: NEXT_PUBLIC_BUSINESS_PHONE (digits with country code, also the
// WhatsApp number), NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY and NEXT_PUBLIC_BUSINESS_EMAIL.
export const BUSINESS = {
  name: 'Markhor Patches',
  nameUpper: 'MARKHOR PATCHES',
  tagline: 'Custom patches for bold brands',
  codePrefix: 'MKP', // quote codes look like MKP-482913
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || '+1 (365) 298-4805',
  phoneTel: (process.env.NEXT_PUBLIC_BUSINESS_PHONE || '13652984805').replace(/\D/g, ''), // also the WhatsApp number
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || '',
  website: 'https://www.markhorpatches.com',
  websiteLabel: 'markhorpatches.com',
  hours: 'Mon to Fri, 9am to 6pm ET',
  address: '',
  trustpilotUrl: '', // review page link; the reviews block stays hidden until real reviews exist
};

// "Markhor Patches, address, phone, email" with empty parts left out.
export function contactLine(sep = ', '): string {
  return [BUSINESS.name, BUSINESS.address, BUSINESS.phoneDisplay, BUSINESS.email].filter(Boolean).join(sep);
}

export const QUOTE_CODE_RE = new RegExp(`^${BUSINESS.codePrefix}-\\d{6}$`);
// Finds a quote code inside a WhatsApp message, tolerant of a missing dash or a space.
export const QUOTE_CODE_IN_TEXT = new RegExp(`${BUSINESS.codePrefix}-?\\s?(\\d{6})`, 'i');
// What the customer's WhatsApp opens with on the thank you page and in emails.
export const waVerifyText = (code: string) => `Hi ${BUSINESS.name}, my quote code is ${code}`;

export function extOf(name: string): string {
  const m = /\.([a-z0-9]+)$/i.exec(name);
  return m ? m[1].toLowerCase() : '';
}

export function formatDeadline(deadline: string, date?: string): string {
  if (deadline === 'Specific deadline' && date) {
    return new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  return deadline;
}
