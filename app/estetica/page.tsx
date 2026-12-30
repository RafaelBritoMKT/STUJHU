import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BarbaraVideo from '@/components/BarbaraVideo';
import { barbaraLiberacaoPoster, barbaraProcedimentosPoster } from '@/lib/barbaraVideoPosters';
import { whatsappUrl } from '@/lib/assets';
import { barbaraPortraitPhoto } from '@/lib/feedbackPhotos';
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
                        <p className="barbara-lead">O cuidado como essência. As mãos como instrumento.</p>
                        <p>
                            Graduada em Estética e Cosmética desde 2022, dediquei três anos ao aprofundamento na
                            massoterapia, aprimorando técnicas de liberação miofascial e ventosaterapia.
                        </p>
                        <p>
                            Como esteticista, massoterapeuta e artesã, encontrei no trabalho manual uma forma de
                            expressar minha sensibilidade, precisão e atenção aos detalhes.
                        </p>
                        <p>
                            Atualmente, direciono minha atuação à estética facial, com um olhar que vai além da
                            aparência. Meus protocolos consideram as condições da pele, os hábitos e a rotina de
                            cada pessoa, respeitando suas particularidades.
                        </p>
                        <p>
                            No StuJhu, minha proposta vai além de procedimentos pontuais: oferecer um atendimento
                            personalizado, com acompanhamento e continuidade, respeitando os objetivos de cada
                            cliente.
                        </p>
                        <p>Mais do que um momento de cuidado, uma experiência de bem-estar.</p>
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
                        <p className="eyebrow">Massoterapia</p>
                        <h2 id="barbara-videos-title">Cuidado profundo,<br />com técnica e calma.</h2>
                        <p>Conheça de perto meu trabalho e a forma como conduzo a liberação miofascial e a ventosaterapia.</p>
                    </div>
                    <div className="barbara-video-single">
                        <BarbaraVideo
                            variant="massagem-original"
                            poster={barbaraLiberacaoPoster}
                            title="Como eu conduzo a liberação"
                            description="Neste vídeo eu explico, com as minhas palavras, como é feita a liberação e o que você pode esperar da sessão."
                        />
                    </div>
                    <div className="barbara-video-single">
                        <BarbaraVideo
                            variant="liberacao"
                            poster={barbaraLiberacaoPoster}
                            title="Liberação miofascial e ventosaterapia"
                            description="Utilizo técnicas que auxiliam no alívio das tensões musculares, na mobilidade e no bem-estar corporal. Cada atendimento é conduzido de forma individualizada, respeitando os limites e as necessidades de cada pessoa. A liberação não é massagem relaxante e pode ser desconfortável durante a sessão, mas relaxa e é muito benéfica."
                        />
                    </div>
                </section>

                <section className="barbara-videos barbara-procedures-video section" aria-labelledby="barbara-facial-title">
                    <div className="barbara-section-heading">
                        <p className="eyebrow">Estética facial</p>
                        <h2 id="barbara-facial-title">Mais do que uma limpeza de pele.<br />Um protocolo para a sua pele.</h2>
                        <p>
                            Cada pele possui características e necessidades próprias. Por isso, meu atendimento
                            começa com uma avaliação individualizada, considerando seus hábitos, sua rotina e as
                            condições da sua pele.
                        </p>
                        <p>
                            A partir dessa avaliação, desenvolvo um protocolo personalizado de limpeza de pele,
                            associado à orientação de home care, para que o cuidado tenha continuidade além do
                            atendimento, incluindo o cuidado no pós.
                        </p>
                    </div>
                    <div className="barbara-video-single">
                        <BarbaraVideo
                            variant="limpeza-original"
                            poster={barbaraProcedimentosPoster}
                            title="Como eu conduzo a limpeza de pele"
                            description="Neste vídeo eu explico como avalio a sua pele e como monto o protocolo personalizado, com orientação de home care para o cuidado continuar em casa."
                        />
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
