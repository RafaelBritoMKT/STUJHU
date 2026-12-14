import { jhullianoProfessionalPhoto } from '@/lib/feedbackPhotos';
import { Photo } from './ui';

export default function Professional() {
  return (
    <section className="professional section" id="profissional" aria-labelledby="professional-title">
      <Photo
        src={jhullianoProfessionalPhoto}
        alt="Jhulliano Duarte em foto original do celular dele, com luz lateral e olhar para a câmera"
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
          São mais de dez anos de profissão e liderando equipes.<br />
          Minha agenda cheia é consequência de uma autoridade<br />
          construída no atendimento, um cliente de cada vez.
        </p>
        <div className="professional-signature">
          <span>Barbeiro &amp; Fundador</span>
          <span className="signature-dot" />
        </div>
      </div>
    </section>
  );
}
