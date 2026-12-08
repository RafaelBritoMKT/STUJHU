'use client';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { assets, navigation, whatsappUrl } from '@/lib/assets';
import { ArrowUp } from './ui';
import ExternalArrow from './ExternalArrow';
import { scrollToSection } from '@/lib/scrollToSection';

export default function Footer() {
  const pathname = usePathname();
  const navHref = (href: string) => href.startsWith('#') && pathname !== '/' ? `/${href}` : href;
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* ESQUERDA: Logo STUJHU */}
        <a href={navHref('#inicio')} onClick={(event) => scrollToSection(event, '#inicio', pathname)} className="footer-logo" aria-label="STUJHU — início">
          <Image src={assets.logo} width={116} height={64} alt="STUJHU" priority={false} />
        </a>

        {/* CENTRO: Menu Horizontal */}
        <nav className="footer-nav" aria-label="Navegação do rodapé">
          {navigation.map(([label, href]) => (
            <a key={href} href={navHref(href)} onClick={(event) => scrollToSection(event, href, pathname)} className="footer-link">
              {label}
            </a>
          ))}
        </nav>

        {/* DIREITA DO MENU: Redes Sociais & Telefone */}
        <div className="footer-social">
          <div className="footer-social-links">
            <a
              href="https://www.instagram.com/barbeiro.jhu/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Jhulliano Duarte (abre em nova aba)"
            >
              Instagram <ExternalArrow className="arrow arrow-external" />
            </a>
            <a
              href="https://www.youtube.com/@barbeirojhu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Canal do YouTube PodCorte STUJHU (abre em nova aba)"
            >
              YouTube <ExternalArrow className="arrow arrow-external" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp do STUJHU (abre em nova aba)"
            >
              WhatsApp <ExternalArrow className="arrow arrow-external" />
            </a>
          </div>
        </div>

        {/* DIVISOR VERTICAL METÁLICO */}
        <span className="footer-divider-v metal-line" aria-hidden="true" />

        {/* EXTREMA DIREITA: Assinatura da Marca */}
        <div className="footer-signature">
          <p className="signature-kicker">
            CONEXÕES<br />
            <span>QUE PERMANECEM.</span>
          </p>
          <span className="signature-line metal-line" aria-hidden="true" />
        </div>
      </div>

      {/* LINHA INFERIOR COMPACTA: Copyright & Voltar ao topo */}
      <div className="footer-bottom-bar">
        <span className="footer-copy">STUJHU © 2026</span>
        <a href={navHref('#inicio')} onClick={(event) => scrollToSection(event, '#inicio', pathname)} className="footer-top-link" aria-label="Voltar ao início">
          Voltar ao topo <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
