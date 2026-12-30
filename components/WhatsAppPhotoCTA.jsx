import { MessageCircle, Camera } from "lucide-react";

import {
  WHATSAPP_ENABLED,
  WHATSAPP_PHOTO_TEXT,
  whatsappLink,
} from "@/data/contact";

// "Send us a photo or video of the problem" call to action.
export default function WhatsAppPhotoCTA({ className = "" }) {
  if (!WHATSAPP_ENABLED) return null;

  return (
    <div
      className={`mx-auto max-w-3xl rounded-3xl border border-green-500/25 bg-green-500/[0.06] p-6 text-center sm:p-8 ${className}`}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-500/15 text-green-300">
        <Camera size={24} aria-hidden="true" />
      </div>

      <h2 className="mt-4 text-2xl font-bold text-white">
        Not sure what&apos;s wrong? Send us a photo or video
      </h2>

      <p className="mx-auto mt-3 max-w-xl leading-7 text-zinc-300">
        Film the noise, snap the warning light or the leak, and send it on
        WhatsApp. Ankit will tell you what it looks like and roughly what it
        will cost. Free, no obligation.
      </p>

      <a
        href={whatsappLink(WHATSAPP_PHOTO_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="whatsapp_photo"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-500"
      >
        <MessageCircle size={18} aria-hidden="true" />
        Send a photo on WhatsApp
      </a>
    </div>
  );
}
