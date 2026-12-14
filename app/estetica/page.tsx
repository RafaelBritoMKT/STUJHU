import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BarbaraVideo from '@/components/BarbaraVideo';
import { whatsappUrl } from '@/lib/assets';
import {
    barbaraPortraitAltPhoto,
    barbaraPortraitPhoto,
    barbaraProcessPhoto,
    barbaraRitualPhoto,
    barbaraServicePhoto,
} from '@/lib/feedbackPhotos';
import { barbaraLiberacaoPoster, barbaraLiberacaoVideo } from '@/lib/barbaraVideoLiberacao';
import { barbaraLimpezaPoster, barbaraLimpezaVideo } from '@/lib/barbaraVideoLimpeza';
import { Photo } from '@/components/ui';
import ExternalArrow from '@/components/ExternalArrow';

export const metadata: Metadata = {
    title: 'Barbara Liecheski | Estética no StuJhu',
    description: 'Barbara Liecheski, esteticista e massoterapeuta no StuJhu em Anápolis. Massoterapia, shiatsu, liberação miofascial, limpeza de pele e cuidado que vai além da pele.',
};

export default function EsteticaPage() {
    return (
        <>
            <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
            <Header />
            <main id="conteudo" tabIndex={-1} className="barbara-page">
                <section className="barbara-hero section" aria-labelledby="barbara-title">
                    <div className="barbara-hero-copy">
                        <Link className="text-link barbara-back-link" href="/#estetica">
                            Voltar para a página inicial
                        </Link>
                        <p className="eyebrow">Estética no StuJhu</p>
                        <h1 id="barbara-title" className="signature-calligraphy barbara-name">
                            Barbara Liecheski
                        </h1>
                        <p className="barbara-role">Esteticista e Massoterapeuta</p>
                        <p className="barbara-lead">
                            Cuidado que vai além da pele, com técnica, escuta e atenção de verdade a cada pessoa
                            que deita na minha maca.
                        </p>
                        <p>
                            Vim de outra cidade e estou construindo meu nome em Anápolis, um atendimento de cada
                            vez, aqui no StuJhu. Se você ainda não me conhece, esta página é o nosso primeiro
                            encontro. Veja como eu trabalho, ouça eu explicando cada cuidado e venha me conhecer
                            pessoalmente.
                        </p>
                        <a className="button barbara-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            Agendar com a Barbara <ExternalArrow />
                        </a>
                    </div>
                    <figure className="barbara-hero-figure">
                        <Photo
                            src={barbaraPortraitPhoto}
                            alt="Barbara Liecheski, esteticista e massoterapeuta do StuJhu, de camisa branca e braços cruzados"
                            className="barbara-hero-photo reveal-image"
                            sizes="(max-width: 700px) 86vw, (max-width: 1099px) 44vw, 460px"
                        />
                        <figcaption>Barbara Liecheski <span>Nova em Anápolis, em casa no StuJhu.</span></figcaption>
                    </figure>
                </section>

                <section className="barbara-videos section" aria-labelledby="barbara-videos-title">
                    <div className="barbara-section-heading">
                        <p className="eyebrow">Ouça da Barbara</p>
                        <h2 id="barbara-videos-title">Ela explica.<br />Você decide com calma.</h2>
                        <p>
                            Dois vídeos curtos para você entender, na voz da Barbara, o que acontece em cada
                            atendimento antes de agendar.
                        </p>
                    </div>
                    <div className="barbara-video-grid">
                        <BarbaraVideo
                            src={barbaraLiberacaoVideo}
                            poster={barbaraLiberacaoPoster}
                            title="Massoterapia, shiatsu e liberação miofascial"
                            description="No vídeo, a Barbara explica como combina massoterapia, shiatsu e liberação miofascial. A liberação não é massagem relaxante. É um trabalho profundo sobre a fáscia e os pontos de tensão, e pode ser desconfortável durante a sessão."
                        />
                        <BarbaraVideo
                            src={barbaraLimpezaVideo}
                            poster={barbaraLimpezaPoster}
                            title="Limpeza de pele"
                            description="Um protocolo de cuidado com a pele feito com calma e atenção ao seu tipo de pele. No vídeo, a Barbara conta como conduz o atendimento do começo ao fim."
                        />
                    </div>
                </section>

                <section className="barbara-care section light" aria-labelledby="barbara-care-title">
                    <div className="barbara-section-heading">
                        <p className="eyebrow">O cuidado de perto</p>
                        <h2 id="barbara-care-title">Cuidado que<br />se vê de perto.</h2>
                        <p>
                            Cada atendimento tem um cuidado. Cada cuidado gera confiança. É assim que a Barbara
                            está construindo a história dela em Anápolis, cliente a cliente, dentro do StuJhu.
                        </p>
                    </div>
                    <div className="barbara-gallery">
                        <figure>
                            <Photo
                                src={barbaraServicePhoto}
                                alt="Barbara Liecheski concentrada durante atendimento de estética em cliente deitada de olhos fechados"
                                sizes="(max-width: 700px) 86vw, 360px"
                            />
                            <figcaption>Atendimento <span>Presença e concentração em cada sessão.</span></figcaption>
                        </figure>
                        <figure>
                            <Photo
                                src={barbaraRitualPhoto}
                                alt="Barbara Liecheski em atendimento sob cortina de água, em sala de estética com luz quente"
                                sizes="(max-width: 700px) 86vw, 360px"
                            />
                            <figcaption>O ritual <span>Água, luz baixa e tempo para o corpo responder.</span></figcaption>
                        </figure>
                        <figure>
                            <Photo
                                src={barbaraPortraitAltPhoto}
                                alt="Barbara Liecheski sorrindo em retrato ao ar livre, com uma mão no cabelo"
                                sizes="(max-width: 700px) 86vw, 360px"
                            />
                            <figcaption>Quem cuida <span>Conheça a Barbara antes da primeira sessão.</span></figcaption>
                        </figure>
                        <figure>
                            <Photo
                                src={barbaraProcessPhoto}
                                alt="Fotografia em preto e branco de Barbara Liecheski em atendimento de massagem em cliente deitado"
                                sizes="(max-width: 700px) 86vw, 360px"
                            />
                            <figcaption>Processo <span>Técnica aplicada com calma e respeito ao seu limite.</span></figcaption>
                        </figure>
                    </div>
                    <div className="barbara-closing">
                        <p>
                            Corte com o Jhulliano, cuidado com a Barbara. Um só estúdio para você sair renovado
                            por inteiro.
                        </p>
                        <a className="button barbara-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            Agendar com a Barbara <ExternalArrow />
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
            <div id="contato" aria-hidden="true" />
            <WhatsAppButton />
        </>
    );
}
