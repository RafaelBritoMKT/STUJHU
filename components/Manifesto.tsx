import { assets } from '@/lib/assets';
import { Lines, Photo } from './ui';

export default function Manifesto() {
    return (
        <section id="manifesto" className="manifesto light section" aria-labelledby="manifesto-title">
            <div className="manifesto-stage">
                <div className="manifesto-copy">
                    <p className="eyebrow">Nossa história</p>
                    <h2 id="manifesto-title">
                        <Lines lines={['Um espaço', 'que nasceu', 'em oração.']} />
                    </h2>
                    <div className="manifesto-bottom">
                        <h3>
                            Depois de anos liderando equipes, chegou a hora de abrir as portas do meu novo espaço.
                            Bem-vindo ao StuJhu.
                        </h3>
                        <p>São mais de dez anos dedicados à profissão, construindo conexões, liderando pessoas, conquistando a confiança dos meus clientes e amadurecendo minha visão sobre a barbearia.</p>
                        <p>O StuJhu nasceu de um propósito que foi fortalecido pela fé. Após um período de oração e reflexão, entendi que era o momento de dar um novo passo. Desde então, tudo aconteceu de forma natural, com Deus conduzindo cada detalhe dessa construção.</p>
                        <p>Mais do que abrir meu próprio estúdio, queria oferecer aos meus clientes aquilo que sempre acreditei que eles mereciam: exclusividade, conforto, atenção e uma experiência verdadeiramente personalizada.</p>
                        <p>Cada detalhe do espaço foi pensado para que você possa desacelerar, aproveitar o seu momento, conversar, relaxar e se sentir em casa, sem abrir mão de uma estrutura de alto padrão.</p>
                        <p>Em pouco tempo, o StuJhu se tornou referência, levando consigo a confiança de clientes que acompanham minha trajetória há anos.</p>
                        <p>O StuJhu é a materialização daquilo em que acredito, tanto como profissional quanto como pessoa. Um espaço onde técnica, cuidado e conexão caminham juntos.</p>
                        <p className="manifesto-sign">Jhulliano Duarte, fundador do StuJhu</p>
                    </div>
                </div>
                <div className="manifesto-gallery manifesto-single">
                    <figure className="manifesto-figure manifesto-figure-featured">
                        <Photo
                            src={assets.studio}
                            alt="Jhulliano de braços abertos mostrando o estúdio, entre cadeiras verdes, espelhos e iluminação geométrica"
                            sizes="(max-width: 700px) 92vw, (max-width: 1099px) 520px, 520px"
                        />
                        <figcaption>
                            STUJHU <span>Meu espaço.</span>
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
