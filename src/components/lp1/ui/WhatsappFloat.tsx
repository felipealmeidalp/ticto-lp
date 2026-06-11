import Image from "next/image";

const COMERCIAL_HREF =
  "https://wa.me/5519920050596?text=Quero%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20Outlier%20XP";

/**
 * Botão flutuante do WhatsApp, fixo no canto inferior direito (com a foto do
 * Thiago Finch + logo do WhatsApp), pílula verde.
 */
export function WhatsappFloat() {
  return (
    <a
      href={COMERCIAL_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex items-center rounded-[88px] bg-[#00BB2D] p-1.5 shadow-[0_2.917px_2.917px_0_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-105"
    >
      <Image
        src="/images/whatsapp.svg"
        alt="Foto do Thiago Finch com a logo do WhatsApp"
        width={48}
        height={47}
      />
    </a>
  );
}
