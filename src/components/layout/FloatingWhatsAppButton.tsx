import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { sanitizeWhatsAppNumber } from "@/lib/whatsapp/message-builder";

interface FloatingWhatsAppButtonProps {
  whatsappNumber: string;
}

export function FloatingWhatsAppButton({
  whatsappNumber,
}: FloatingWhatsAppButtonProps) {
  const digits = sanitizeWhatsAppNumber(whatsappNumber);
  if (!digits) return null;

  return (
    <a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر WhatsApp"
      title="تواصل معنا عبر WhatsApp"
      className="fixed bottom-20 left-4 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#071B16] shadow-lg ring-2 ring-[#071B16]/15 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:bottom-6 md:left-6 md:h-14 md:w-14"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
