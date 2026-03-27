import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/237676638944?text=Bonjour%20Deliza%2C%20je%20souhaite%20passer%20une%20commande."
      target="_blank"
      rel="noreferrer"
      aria-label="Commander sur WhatsApp"
      className="whatsapp-float"
    >
      <span className="whatsapp-wave whatsapp-wave-1" />
      <span className="whatsapp-wave whatsapp-wave-2" />
      <span className="whatsapp-wave whatsapp-wave-3" />
      <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_50px_rgba(37,211,102,0.35)]">
        <MessageCircle size={28} />
      </span>
    </a>
  );
}