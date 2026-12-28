import {
  resultAltPhoto1,
  resultAltPhoto2,
  resultAltPhoto3,
  resultAltPhoto4,
  resultAltPhoto5,
  resultAltPhoto6,
} from '@/lib/newPhotos';
import { Lines, Photo } from './ui';

const results = [
  { src: resultAltPhoto1, alt: 'Cliente de perfil virado para a esquerda com corte e barba finalizados no StuJhu' },
  { src: resultAltPhoto2, alt: 'Cliente de perfil virado para a direita com corte e barba finalizados no StuJhu' },
  { src: resultAltPhoto3, alt: 'Cliente virado para a esquerda com degradê e barba finalizados no StuJhu' },
  { src: resultAltPhoto4, alt: 'Cliente sorrindo virado para a direita com corte e barba finalizados no StuJhu' },
  { src: resultAltPhoto5, alt: 'Cliente virado para a esquerda com cabelo penteado e barba finalizados no StuJhu' },
  { src: resultAltPhoto6, alt: 'Cliente virado para a direita com corte e barba finalizados no StuJhu' },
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
