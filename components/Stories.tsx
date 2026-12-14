'use client';

import { useState, type KeyboardEvent } from 'react';
import { assets } from '@/lib/assets';

export type StorySlide = {
  id: string;
  lines: readonly string[];
  photo: string;
  alt: string;
  author?: string;
};

// Add only verified, approved client stories here. This first slide is brand copy,
// not a client testimonial. Navigation becomes available when more slides exist.
const institutionalStories: readonly StorySlide[] = [{
  id: 'conexoes',
  lines: ['Corte, conversa e presença.', 'Cada atendimento vira memória.'],
  photo: assets.story,
  alt: 'Jhulliano atrás de um cliente com cabelo e barba finalizados no Studio',
}];

function StoryArrow({ previous = false }: { previous?: boolean }) {
  return <svg viewBox="0 0 32 20" fill="none" aria-hidden="true" focusable="false"><path d={previous ? 'M28 10H4m8-7-8 7 8 7' : 'M4 10h24m-8-7 8 7-8 7'} stroke="currentColor" strokeWidth="1.2" /></svg>;
}

export default function Stories({ slides = institutionalStories }: { slides?: readonly StorySlide[] }) {
  const entries = slides.length ? slides : institutionalStories;
  const [activeIndex, setActiveIndex] = useState(0);
  const index = activeIndex % entries.length;
  const story = entries[index];
  const hasMoreStories = entries.length > 1;

  function move(direction: number) {
    setActiveIndex((current) => (current + direction + entries.length) % entries.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (!hasMoreStories || event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setActiveIndex(event.key === 'Home' ? 0 : entries.length - 1);
    }
  }

  return (
    <section id="historias" className="stories section light" aria-labelledby="stories-title" aria-roledescription={hasMoreStories ? 'carrossel' : undefined} tabIndex={hasMoreStories ? 0 : undefined} onKeyDown={handleKeys}>
      <div className="stories-heading">
        <p className="eyebrow">Histórias reais</p>
        <h2 id="stories-title" data-reveal>
          <span className="line-mask"><span className="line-inner">Toda cadeira</span></span>
          <span className="line-mask"><span className="line-inner">tem uma história.</span></span>
        </h2>
      </div>
      <div className="story-copy">
        <div id="story-statement" className="story-statement" aria-live="polite" aria-atomic="true">
          <p>{story.lines.map((line) => <span key={line}>{line}</span>)}</p>
          {story.author && <p className="story-author">{story.author}</p>}
        </div>
        {hasMoreStories && (
          <div className="story-navigation" role="group" aria-label="Navegação das histórias">
            <button type="button" onClick={() => move(-1)} aria-label="História anterior" aria-controls="story-statement story-photo"><StoryArrow previous /></button>
            <button type="button" onClick={() => move(1)} aria-label="Próxima história" aria-controls="story-statement story-photo"><StoryArrow /></button>
            <span className="story-position" aria-live="polite">{index + 1} / {entries.length}</span>
          </div>
        )}
      </div>
      <div id="story-photo" className="story-image-block">
        <div className="google-reviews-panel" role="img" aria-label="Nota 5,0 de 5, em mais de 90 avaliações de clientes no Google">
          <span className="google-reviews-mark" aria-hidden="true">G</span>
          <span className="google-reviews-value" aria-hidden="true">5,0</span>
          <span className="google-reviews-stars" aria-hidden="true">★★★★★</span>
          <p aria-hidden="true">+90 avaliações<br />no Google</p>
          <span className="google-reviews-note" aria-hidden="true">Avaliações escritas por clientes</span>
        </div>
      </div>
    </section>
  );
}
