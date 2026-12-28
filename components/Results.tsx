import {
  resultPhoto1,
  resultPhoto2,
  resultPhoto3,
  resultPhoto4,
  resultPhoto5,
  resultPhoto6,
  resultPhoto7,
  resultPhoto8,
} from '@/lib/newPhotos';
import { Lines, Photo } from './ui';

const results = [
  { src: resultPhoto1, alt: 'Cliente sorrindo com corte e barba grisalha finalizados no StuJhu' },
  { src: resultPhoto2, alt: 'Cliente sorrindo com degradê e barba finalizados no StuJhu' },
  { src: resultPhoto3, alt: 'Cliente sorrindo com corte curto e barba finalizados no StuJhu' },
  { src: resultPhoto4, alt: 'Cliente com cabelo penteado para trás e barba cheia finalizados no StuJhu' },
  { src: resultPhoto5, alt: 'Cliente com barba grisalha longa e corte curto finalizados no StuJhu' },
  { src: resultPhoto6, alt: 'Cliente de perfil com cabelo mais longo e barba finalizados no StuJhu' },
  { src: resultPhoto7, alt: 'Cliente com cabelo cacheado e bigode finalizados no StuJhu' },
  { src: resultPhoto8, alt: 'Cliente com cabelo e barba brancos finalizados no StuJhu' },
];

export default function Results() {
  return (
    <section id="resultados" className="results section" aria-labelledby="results-title">
      <div className="results-heading">
        <p className="eyebrow">Resultados</p>
        <h2 id="results-title" data-reveal>
          <Lines lines={['Quem senta aqui', 'sai daqui pronto.']} />
        </h2>
        <p>Cortes e barbas feitos no StuJhu, em Anápolis.</p>
      </div>
      <div className="results-grid">
        {results.map((result, index) => (
          <figure className={`results-figure results-figure-${index + 1}`} key={result.alt}>
            <Photo src={result.src} alt={result.alt} sizes="(max-width: 700px) 44vw, (max-width: 1099px) 22vw, 300px" />
          </figure>
        ))}
      </div>
    </section>
  );
}
