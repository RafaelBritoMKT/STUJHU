'use client';

import { useEffect, useRef } from 'react';
import {
  reviewFagnerAvatarPhoto,
  reviewGaldinoAvatarPhoto,
  reviewGanimAvatarPhoto,
  reviewGustavoAvatarPhoto,
  reviewLauraAvatarPhoto,
} from '@/lib/newPhotos';

type Review = {
  id: string;
  name: string;
  text: string;
  avatar: string;
  localGuide?: boolean;
};

// Avaliações reais do Google, conferidas em 2026-12-28, com foto de perfil de cada cliente.
const reviews: readonly Review[] = [
  {
    id: 'laura',
    name: 'Laura Vanuncio de Morais',
    text: 'Studio de barbearia excelente! Atendimento impecável e muito cuidado com a limpeza... O ambiente é agradável, com um design conceitual e aconchegante. O serviço é feito com cuidado, atenção e conexão...',
    avatar: reviewLauraAvatarPhoto,
  },
  {
    id: 'ganim',
    name: 'GANIM',
    text: 'Conheço o Jhu tem tempo, e esse novo passo para seu próprio Studio, era certeza de sucesso! Um lugar aconchegante, que te faz querer ficar lá apenas conversando!... Todo o sucesso para vocês!',
    avatar: reviewGanimAvatarPhoto,
  },
  {
    id: 'galdino',
    name: 'galdino protazio',
    text: 'Jhulliano é um barbeiro excepcional, uma pessoa ímpar e um ambiente que Anápolis nunca viu. Definitivamente a melhor barbearia de Anápolis.',
    avatar: reviewGaldinoAvatarPhoto,
    localGuide: true,
  },
  {
    id: 'fagner',
    name: 'Fagner Gouveia',
    text: 'Experiência fantástica! Atendimento de alto nível, ambiente agradável e um corte impecável, feito com muito profissionalismo e atenção aos detalhes, faz da forma que pedimos. Sem dúvida, um dos melhores barbeiros da região. Recomendo!',
    avatar: reviewFagnerAvatarPhoto,
    localGuide: true,
  },
  {
    id: 'gustavo',
    name: 'Gustavo Melo',
    text: 'Excelente profissional, ambiente massa e o corte de cabelo sempre fica no jeito. Recomendo demais. Sou cliente há mais de 4 anos.',
    avatar: reviewGustavoAvatarPhoto,
    localGuide: true,
  },
];

export default function Stories() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef(0);
  const hoveringRef = useRef(false);
  const interactingRef = useRef(false);

  const pauseAutoScroll = (milliseconds = 6000) => {
    pausedUntilRef.current = Date.now() + milliseconds;
  };

  const scrollReviews = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    pauseAutoScroll();
    const card = track.querySelector<HTMLElement>('.review-card');
    const amount = card ? card.offsetWidth + 18 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0.25 },
    );
    observer.observe(track);

    const timer = window.setInterval(() => {
      if (!visible || hoveringRef.current || interactingRef.current) return;
      if (Date.now() < pausedUntilRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 8) return;
      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }
      const card = track.querySelector<HTMLElement>('.review-card');
      const amount = card ? card.offsetWidth + 18 : track.clientWidth * 0.8;
      track.scrollBy({ left: amount, behavior: 'smooth' });
    }, 4500);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);
  return (
    <section id="historias" className="stories stories-reviews stories-dark section" aria-labelledby="stories-title">
      <div className="stories-top">
        <div className="stories-heading">
          <p className="eyebrow">Histórias reais</p>
          <h2 id="stories-title" data-reveal>
            <span className="line-mask"><span className="line-inner">Toda cadeira</span></span>
            <span className="line-mask"><span className="line-inner">tem uma história.</span></span>
          </h2>
          <p className="stories-intro">Corte, conversa e presença. Cada atendimento vira memória, e quem viveu conta aqui.</p>
        </div>
        <div className="story-image-block">
          <div className="google-reviews-panel" role="img" aria-label="Nota 5,0 de 5, em 93 avaliações de clientes no Google">
            <span className="google-reviews-mark" aria-hidden="true">G</span>
            <span className="google-reviews-value" aria-hidden="true">5,0</span>
            <span className="google-reviews-stars" aria-hidden="true">★★★★★</span>
            <p aria-hidden="true">93 avaliações<br />no Google</p>
            <span className="google-reviews-note" aria-hidden="true">Avaliações escritas por clientes</span>
          </div>
        </div>
      </div>
      <div
        className="reviews-carousel"
        onMouseEnter={() => { hoveringRef.current = true; }}
        onMouseLeave={() => { hoveringRef.current = false; pauseAutoScroll(2500); }}
        onPointerDown={() => { interactingRef.current = true; }}
        onPointerUp={() => { interactingRef.current = false; pauseAutoScroll(); }}
        onPointerCancel={() => { interactingRef.current = false; pauseAutoScroll(); }}
        onTouchStart={() => { interactingRef.current = true; }}
        onTouchEnd={() => { interactingRef.current = false; pauseAutoScroll(); }}
        onWheel={() => pauseAutoScroll()}
        onFocus={() => { hoveringRef.current = true; }}
        onBlur={() => { hoveringRef.current = false; pauseAutoScroll(2500); }}
      >
        <div className="reviews-track" ref={trackRef} aria-label="Avaliações de clientes, arraste para o lado">
        {reviews.map((review, index) => (
          <article key={review.id} className={`review review-card review-${index + 1}`}>
            <span className="review-quote" aria-hidden="true">&ldquo;</span>
            <p className="review-stars" role="img" aria-label="Avaliação de 5 estrelas">★★★★★</p>
            <blockquote>{review.text}</blockquote>
            <footer>
              <img className="review-avatar" src={review.avatar} alt={`Foto de perfil de ${review.name} no Google`} loading="lazy" width={72} height={72} />
              <span className="review-person">
                <strong>{review.name}</strong>
                <span className="review-source">
                  <span className="review-google-g" aria-hidden="true">G</span>
                  Google{review.localGuide ? ' Local Guide' : ''}
                </span>
              </span>
            </footer>
          </article>
        ))}
        </div>
        <div className="reviews-nav">
          <button type="button" onClick={() => scrollReviews(-1)} aria-label="Avaliação anterior">←</button>
          <button type="button" onClick={() => scrollReviews(1)} aria-label="Próxima avaliação">→</button>
          <span>Arraste para o lado</span>
        </div>
      </div>
    </section>
  );
}
