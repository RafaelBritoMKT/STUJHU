import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BarbaraVideo from '@/components/BarbaraVideo';
import { barbaraLiberacaoPoster, barbaraProcedimentosPoster } from '@/lib/barbaraVideoPosters';
import { whatsappUrl } from '@/lib/assets';
import {
    barbaraRitualPhoto,
    barbaraPortraitPhoto,
    barbaraProcessPhoto,
    barbaraServicePhoto,
} from '@/lib/feedbackPhotos';
import { Photo } from '@/components/ui';
import ExternalArrow from '@/components/ExternalArrow';

export const metadata: Metadata = {
    title: 'Barbara Liecheski | Estética no StuJhu',
    description: 'Barbara Liecheski, esteticista e massoterapeuta no StuJhu em Anápolis. Massoterapia, shiatsu, liberação miofascial, limpeza de pele e cuidado que vai além da pele.',
    alternates: { canonical: 'https://stujhu.com.br/estetica' },
    openGraph: {
        title: 'Barbara Liecheski | Estética no StuJhu',
        description: 'Massoterapia, shiatsu, liberação miofascial e limpeza de pele no StuJhu em Anápolis.',
        url: 'https://stujhu.com.br/estetica',
        siteName: 'StuJhu',
        locale: 'pt_BR',
        type: 'website',
        images: [{ url: 'https://stujhu.com.br/og-image.jpg', width: 1200, height: 630, alt: 'StuJhu, estética autoral em Anápolis', type: 'image/jpeg' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Barbara Liecheski | Estética no StuJhu',
        description: 'Massoterapia, shiatsu, liberação miofascial e limpeza de pele no StuJhu em Anápolis.',
        images: [{ url: 'https://stujhu.com.br/og-image.jpg', alt: 'StuJhu, estética autoral em Anápolis' }],
    },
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
                            encontro. Veja como eu trabalho em cada cuidado e venha me conhecer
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
                        <figcaption>Barbara Liecheski <span>Esteticista e Massoterapeuta, cuidado com técnica e calma.</span></figcaption>
                    </figure>
                </section>

                <section className="barbara-videos section" aria-labelledby="barbara-videos-title">
                    <div className="barbara-section-heading">
                        <p className="eyebrow">Barbara em atendimento</p>
                        <h2 id="barbara-videos-title">Cuidado profundo,<br />com técnica e calma.</h2>
                        <p>
                            Veja de perto como a Barbara conduz a liberação miofascial e a ventosaterapia antes
                            de agendar.
                        </p>
                    </div>
                    <div className="barbara-video-single">
                        <BarbaraVideo
                            variant="liberacao"
                            poster={barbaraLiberacaoPoster}
                            title="Liberação miofascial e ventosaterapia"
                            description="A Barbara trabalha a fáscia e os pontos de tensão com técnica e atenção ao limite de cada pessoa. A liberação não é massagem relaxante. É um trabalho profundo e pode ser desconfortável durante a sessão. A ventosaterapia complementa o cuidado conforme a necessidade do atendimento."
                        />
                    </div>
                </section>

                <section className="barbara-videos barbara-procedures-video section" aria-labelledby="barbara-procedures-video-title">
                    <div className="barbara-section-heading">
                        <p className="eyebrow">Procedimentos completos</p>
                        <h2 id="barbara-procedures-video-title">Do começo ao fim,<br />sem pressa.</h2>
                        <p>
                            Acompanhe a massoterapia e a limpeza de pele completas e veja cada etapa do cuidado
                            antes de agendar.
                        </p>
                    </div>
                    <div className="barbara-video-single">
                        <BarbaraVideo
                            variant="procedimentos"
                            poster={barbaraProcedimentosPoster}
                            title="Massoterapia e limpeza de pele"
                            description="Um registro completo dos procedimentos, com técnica, calma e respeito ao limite de cada pessoa em todas as etapas do atendimento."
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
                                sizes="(max-width: 700px) 86vw, 430px"
                            />
                            <figcaption>Atendimento <span>Presença e concentração em cada sessão.</span></figcaption>
                        </figure>
                        <figure>
                            <Photo
                                src={barbaraRitualPhoto}
                                alt="Barbara Liecheski em atendimento com água sobre o cliente no StuJhu"
                                sizes="(max-width: 700px) 86vw, 430px"
                            />
                            <figcaption>Cuidado <span>Água, calma e presença em cada sessão.</span></figcaption>
                        </figure>
                        <figure>
                            <Photo
                                src={barbaraProcessPhoto}
                                alt="Fotografia em preto e branco de Barbara Liecheski em atendimento de massagem em cliente deitado"
                                sizes="(max-width: 700px) 86vw, 430px"
                            />
                            <figcaption>Processo <span>Técnica aplicada com calma e respeito ao seu limite.</span></figcaption>
                        </figure>
                    </div>
                    <div className="barbara-closing">
                        <p>
                            Com a Barbara, cada sessão é conduzida com técnica, escuta e respeito ao seu limite.
                            Um cuidado pensado para o seu corpo e para a sua pele.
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
