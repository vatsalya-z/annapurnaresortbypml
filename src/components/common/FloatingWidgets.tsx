"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { RESORT_INFO } from "@/data/resort";
import { trackResortEvent } from "@/lib/seo/analytics";

export function FloatingWidgets() {
  const whatsappUrl = `https://wa.me/${RESORT_INFO.phone.whatsappRaw}?text=${encodeURIComponent(
    RESORT_INFO.whatsappDefaultMessage
  )}`;

  return (
    <div
      className="hidden md:flex fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex-col items-end gap-2.5"
      aria-label="Quick contact floating actions"
    >
      <a
        href={`tel:${RESORT_INFO.phone.primaryRaw}`}
        onClick={() => trackResortEvent("phone_click", { placement: "floating_widget" })}
        aria-label={`Call ${RESORT_INFO.name} at ${RESORT_INFO.phone.primary}`}
        className="group inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-[var(--navy)] text-[var(--white)] border border-[var(--sand-border)] shadow-lg hover:bg-[var(--teal)] hover:border-[var(--teal)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--coral)]"
      >
        <FaPhoneAlt
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          Call Desk
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackResortEvent("whatsapp_click", { placement: "floating_widget" })}
        aria-label="Chat on WhatsApp for booking enquiry"
        className="group inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-[#25D366] text-[var(--white)] border border-[rgba(255,255,255,0.4)] shadow-lg hover:brightness-95 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
      >
        <FaWhatsapp
          className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
