import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with M A BUILDERS DELHI NV on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 sm:h-14 items-center gap-2.5 rounded-full bg-[#16A34A] px-3.5 sm:px-5 text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#15803D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
