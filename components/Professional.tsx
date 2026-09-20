import { assets } from '@/lib/assets';
import { Photo } from './ui';

export default function Professional() {
  return (
    <section className="professional section" id="profissional" aria-labelledby="professional-title">
      <Photo
        src={assets.professional}
        alt="Close editorial de Jhulliano com roupa clara, barba e luz lateral no rosto"
        className="professional-photo reveal-image"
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
          Técnica, escuta e autenticidade<br />para transformar mais que o visual.
        </p>
        <div className="professional-signature">
          <span>Barbeiro &amp; Fundador</span>
          <span className="signature-dot" />
        </div>
      </div>
    </section>
  );
}
