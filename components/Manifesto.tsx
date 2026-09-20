import { assets } from '@/lib/assets';
import { Lines, Photo } from './ui';
export default function Manifesto() {
    return <section id="manifesto" className="manifesto light section" aria-labelledby="manifesto-title">
    <div className="manifesto-stage"><div className="manifesto-copy"><p className="eyebrow">Nosso manifesto</p><h2 id="manifesto-title"><Lines lines={['Uma cadeira.', 'Um corte.', 'Uma conversa.']}/></h2>
    <div className="manifesto-bottom"><h3>Mais que um studio,<br />um encontro real.</h3><p>Mais que estética, criamos conexões reais. Aqui, o cuidado vai além do espelho. É sobre identidade, confiança e o homem que você escolhe ser todos os dias.</p></div></div>
    <figure className="manifesto-figure"><Photo src={assets.studio} alt="Jhulliano de braços abertos no studio, entre cadeiras verdes, espelhos e iluminação geométrica" sizes="(max-width: 700px) 82vw, (max-width: 1099px) 39vw, 410px"/><figcaption>STUJHU <span>Um encontro real.</span></figcaption></figure></div>
  </section>;
}
