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
          Na cadeira, eu leio o seu estilo antes de pegar a tesoura.<br />
          Técnica, conversa boa e acabamento no detalhe<br />
          para você sair daqui se reconhecendo no espelho.
        </p>
        <div className="professional-signature">
          <span>Barbeiro &amp; Fundador</span>
          <span className="signature-dot" />
        </div>
      </div>
    </section>
  );
}
