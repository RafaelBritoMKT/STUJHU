import { jhullianoStudioPortrait } from '@/lib/newPhotos';
import { Photo } from './ui';

export default function Professional() {
  return (
    <section className="professional section" id="profissional" aria-labelledby="professional-title">
      <Photo
        src={jhullianoStudioPortrait}
        alt="Jhulliano Duarte sorrindo em retrato de estúdio, sentado e olhando para a câmera"
        className="professional-photo professional-photo-original reveal-image"
        sizes="(max-width: 700px) 72vw, (max-width: 1099px) 38vw, 380px"
      />
      <div className="professional-copy">
        <div className="editorial-header">
          <p className="eyebrow">Profissional</p>
          <span className="editorial-line metal-line" aria-hidden="true" />
        </div>
        <div className="professional-signature-badge">
          <h2 id="professional-title" className="signature-calligraphy">
            Jhulliano Duarte
          </h2>
        </div>
        <p className="professional-description" data-copy>
          Ao longo da minha trajetória, aprendi que a confiança se constrói nos detalhes. Por isso
          cada atendimento é conduzido com atenção, respeito à individualidade e dedicação à
          profissão.
        </p>
        <div className="professional-signature">
          <span>Barbeiro &amp; Fundador</span>
          <span className="signature-dot" />
        </div>
      </div>
    </section>
  );
}
