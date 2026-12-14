import { jhullianoPresentationPhoto } from '@/lib/feedbackPhotos';
import { ArrowDown, BookingLink, Lines, Photo } from './ui';

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-ambient" aria-hidden="true" />
      <Photo
        src={jhullianoPresentationPhoto}
        alt="Jhulliano Duarte, fundador do StuJhu, sentado em foto original do celular dele"
        className="hero-photo hero-photo-original"
        hero
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 72vw, 66vw"
      />
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-eyebrow" aria-hidden="true">
          <span className="hero-eyebrow-line" />
          ESTÉTICA AUTORAL
        </p>
        <h1 id="hero-title">
          <Lines lines={['O corte é apenas', 'parte da', 'experiência.']} />
        </h1>
        <p className="hero-subtitle">Toda história gera uma conexão.</p>
        <div className="hero-actions">
          <BookingLink className="hero-cta-primary">Agendar horário</BookingLink>
          <a className="hero-cta-secondary text-link" href="#manifesto">
            Conhecer o Studio <ArrowDown className="hero-arrow-down" />
          </a>
        </div>
      </div>

      <a href="#manifesto" className="hero-scroll-indicator" aria-label="Rolar para o Manifesto">
        <span className="hero-scroll-track" aria-hidden="true">
          <span className="hero-scroll-thumb" />
        </span>
        <span className="hero-scroll-text" aria-hidden="true">SCROLL</span>
      </a>
    </section>
  );
}

