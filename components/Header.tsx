'use client';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { assets, navigation, podcorteWhatsappUrl } from '@/lib/assets';
import { BookingLink } from './ui';
import ExternalArrow from './ExternalArrow';
import { scrollToSection } from '@/lib/scrollToSection';
export default function Header() {
    const pathname = usePathname();
    const navHref = (href: string) => href.startsWith('#') && pathname !== '/' ? `/${href}` : href;
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const dialog = useRef<HTMLDialogElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 50);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    useEffect(() => {
        if (!open) return;
        const element = dialog.current;
        const trigger = toggle.current;
        element?.showModal();
        const oldBodyOverflow = document.body.style.overflow;
        const oldHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        const media = window.matchMedia('(min-width: 1024px)');
        const closeOnDesktop = () => {
            if (media.matches) setOpen(false);
        };
        media.addEventListener('change', closeOnDesktop);

        return () => {
            element?.close();
            document.body.style.overflow = oldBodyOverflow;
            document.documentElement.style.overflow = oldHtmlOverflow;
            media.removeEventListener('change', closeOnDesktop);
            trigger?.focus({ preventScroll: true });
        };
    }, [open]);

    return (
      <>
        <header className={`header ${scrolled ? 'is-scrolled' : ''} ${pathname === '/podcorte' ? 'header-podcorte' : ''} ${pathname === '/estetica' ? 'header-estetica' : ''}`}>
          <a className="header-logo" href={navHref('#inicio')} onClick={(event) => scrollToSection(event, '#inicio', pathname)} aria-label="STUJHU — início">
            <Image src={pathname === '/estetica' && !scrolled ? assets.logoColor : assets.logo} alt="STUJHU" width={96} height={53} loading="eager" fetchPriority="high" />
          </a>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map(([label, href]) => (
              <a href={navHref(href)} onClick={(event) => scrollToSection(event, href, pathname)} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-booking">
            {pathname === '/podcorte' && (
              <a className="button header-podcorte-btn" href={podcorteWhatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Reservar minha gravação no PodCorte pelo WhatsApp (abre em nova aba)">
                Reservar minha gravação <ExternalArrow className="arrow arrow-external" />
              </a>
            )}
            <BookingLink className="header-booking-btn">
              <span className="header-booking-text">Agendar horário</span>
            </BookingLink>
          </div>
          <button
            className="menu-toggle"
            ref={toggle}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Abrir menu"
          >
            <span />
            <span />
          </button>
        </header>
        <dialog
          ref={dialog}
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Menu de navegação"
          onCancel={() => setOpen(false)}
          data-lenis-prevent
        >
          <div className="mobile-menu-inner">
            <div className="mobile-menu-top">
              <Image src={assets.logo} width={90} height={50} alt="STUJHU" />
              <button
                autoFocus
                type="button"
                className="mobile-menu-close"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <nav aria-label="Navegação mobile" className="mobile-menu-nav">
              {navigation.map(([label, href], i) => (
                <a href={navHref(href)} onClick={(event) => { setOpen(false); scrollToSection(event, href, pathname); }} key={href} className="mobile-nav-link">
                  <span className="mobile-nav-num">0{i + 1}</span>
                  <span className="mobile-nav-label">{label}</span>
                </a>
              ))}
            </nav>
            <div className="mobile-menu-footer">
              {pathname === '/podcorte' ? (
                <div className="mobile-menu-actions">
                  <a className="button mobile-menu-podcorte-btn" href={podcorteWhatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Reservar minha gravação no PodCorte pelo WhatsApp (abre em nova aba)">
                    Reservar minha gravação
                  </a>
                </div>
              ) : (
                <BookingLink className="mobile-menu-btn" />
              )}
              <p className="mobile-menu-tagline">Uma cadeira. Um corte. Uma conversa.</p>
            </div>
          </div>
        </dialog>
      </>
    );
}
