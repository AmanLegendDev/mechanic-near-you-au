// Single place for contact details used by buttons across the site.
// To turn the WhatsApp buttons off, set WHATSAPP_ENABLED to false.

export const PHONE_DISPLAY = "0406 396 397";
export const PHONE_TEL = "tel:+61406396397";

export const WHATSAPP_ENABLED = true;
// International format without "+" or leading 0, as wa.me expects.
export const WHATSAPP_NUMBER = "61406396397";

export const GOOGLE_REVIEW_LINK = "https://g.page/r/CSt3KobLYlTWEAE/review";

export function whatsappLink(text = "") {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const WHATSAPP_PHOTO_TEXT =
  "Hi Ankit, here's a photo/video of my car problem. Car (make/model/year): \nSuburb: \nWhat's happening: ";
