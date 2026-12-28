import {
  resultPhoto1,
  resultPhoto2,
  resultPhoto3,
  resultPhoto4,
  resultPhoto5,
  resultPhoto6,
} from '@/lib/newPhotos';
import { Lines, Photo } from './ui';

const results = [
  { src: resultPhoto1, alt: 'Cliente sorrindo com corte e barba grisalha finalizados no StuJhu' },
  { src: resultPhoto2, alt: 'Cliente sorrindo de camiseta branca com corte e barba finalizados no StuJhu' },
  { src: resultPhoto3, alt: 'Cliente de regata com corte e barba grisalha finalizados no StuJhu' },
  { src: resultPhoto4, alt: 'Cliente de camiseta preta com cabelo penteado e barba finalizados no StuJhu' },
  { src: resultPhoto5, alt: 'Cliente de cabelo preto e camiseta branca com corte e barba finalizados no StuJhu' },
  { src: resultPhoto6, alt: 'Cliente de cabelo cacheado com corte e bigode finalizados no StuJhu' },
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
