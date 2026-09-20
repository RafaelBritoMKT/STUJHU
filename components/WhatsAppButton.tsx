import Image from 'next/image';
import { assets, whatsappUrl } from '@/lib/assets';

export default function WhatsAppButton() {
  return (
    <aside className="whatsapp-floating" aria-label="Atendimento via WhatsApp">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Falar no WhatsApp com Jhulliano Duarte (abre em nova aba)"
        data-cursor="WHATSAPP"
      >
        <span className="whatsapp-tooltip" aria-hidden="true">
          Agendar pelo WhatsApp
        </span>
        <div className="whatsapp-icon-wrap">
          <Image
            src={assets.whatsapp}
            alt="Ícone do WhatsApp STUJHU"
            width={72}
            height={72}
            className="whatsapp-icon-img"
            priority={false}
          />
        </div>
      </a>
    </aside>
  );
}

