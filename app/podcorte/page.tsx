import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { assets, podcorteWhatsappUrl } from '@/lib/assets';
import { podcorteSiteBastidoresPhoto, podcorteSiteConversaPhoto, podcorteSitePodcastPhoto } from '@/lib/newPhotos';
import { Photo } from '@/components/ui';
export const metadata: Metadata = {
    title: 'PodCorte | StuJhu',
    description: 'Reserve sua gravação no PodCorte e fortaleça posicionamento, autoridade e conexões que geram oportunidades.',
    alternates: { canonical: 'https://stujhu.com.br/podcorte' },
    openGraph: {
        title: 'PodCorte | StuJhu',
        description: 'Reserve sua gravação no PodCorte e fortaleça posicionamento, autoridade e conexões que geram oportunidades.',
        url: 'https://stujhu.com.br/podcorte',
        siteName: 'StuJhu',
        locale: 'pt_BR',
        type: 'website',
        images: [{ url: 'https://stujhu.com.br/og-image.jpg', width: 1200, height: 630, alt: 'StuJhu, estética autoral em Anápolis', type: 'image/jpeg' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'PodCorte | StuJhu',
        description: 'Reserve sua gravação no PodCorte e fortaleça posicionamento, autoridade e conexões que geram oportunidades.',
        images: [{ url: 'https://stujhu.com.br/og-image.jpg', alt: 'StuJhu, estética autoral em Anápolis' }],
    },
};

export default function PodCortePage() {
    return (
        <>
            <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
            <Header />
            <main id="conteudo" tabIndex={-1} className="podcorte-page">
                <section className="podcorte-page-section section" aria-labelledby="podcorte-page-title">
                    <div className="podcorte-page-inner">
                        <Link className="text-link podcorte-back-link" href="/#podcorte">
                            Voltar ao PodCorte
                        </Link>
                        <div className="podcorte-offer">
                            <div className="podcorte-offer-intro">
                                <p className="eyebrow">Conexões que geram oportunidades</p>
                                <h1 id="podcorte-page-title">Muito além de uma entrevista.</h1>
                                <div className="podcorte-offer-copy">
                                    <p>O PodCorte foi desenhado dentro do StuJhu para transformar histórico profissional em autoridade de mercado e conexões concretas.</p>
                                    <p className="podcorte-offer-note">Apresentação estruturada de quem você é, sua proposta de valor e seu diferencial competitivo.</p>
                                </div>
                            </div>
                            <ol className="podcorte-deliveries" aria-label="Pacote de entregas do PodCorte">
                                <li>
                                    <span>01</span>
                                    <h2>YouTube Master</h2>
                                    <p>Episódio principal com narrativa completa sobre sua trajetória empresarial.</p>
                                </li>
                                <li>
                                    <span>02</span>
                                    <h2>3 Reels verticais</h2>
                                    <p>Cortes de alto impacto publicados no Instagram ao longo da semana.</p>
                                </li>
                                <li>
                                    <span>03</span>
                                    <h2>Pós-produção</h2>
                                    <p>Gravação em estúdio com captação, iluminação e edição de padrão cinema.</p>
                                </li>
                            </ol>
                            <figure className="podcorte-page-photo">
                                <Photo src={assets.videoPoster} alt="Gravação de conversa no PodCorte do StuJhu" sizes="(max-width: 768px) 92vw, 88vw" />
                                <figcaption>Conversa, presença e autoridade</figcaption>
                            </figure>
                            <div className="podcorte-gallery podcorte-site-gallery">
                                <figure>
                                    <Photo src={podcorteSiteBastidoresPhoto} alt="Bastidores da gravação do PodCorte no StuJhu" sizes="(max-width: 768px) 92vw, 30vw" />
                                    <figcaption>Bastidores</figcaption>
                                </figure>
                                <figure>
                                    <Photo src={podcorteSiteConversaPhoto} alt="Conversa durante gravação do PodCorte no StuJhu" sizes="(max-width: 768px) 92vw, 30vw" />
                                    <figcaption>Conversa</figcaption>
                                </figure>
                                <figure>
                                    <Photo src={podcorteSitePodcastPhoto} alt="Gravação do podcast PodCorte no StuJhu" sizes="(max-width: 768px) 92vw, 30vw" />
                                    <figcaption>Podcast</figcaption>
                                </figure>
                            </div>
                            <div className="podcorte-network">
                                <div>
                                    <p className="eyebrow">Comunidade de negócios</p>
                                    <h2>Conexões que não terminam na gravação.</h2>
                                </div>
                                <div className="podcorte-network-copy">
                                    <p>Você se torna parte ativa da rede do StuJhu, conectando-se diretamente com clientes, fundadores e tomadores de decisão.</p>
                                    <p>Recomendação direta e qualificada de seus serviços perante novas demandas da comunidade. Conexões geram conexões: indicação confirmada gera bonificação na sua participação.</p>
                                </div>
                            </div>
                            <div className="podcorte-cta">
                                <div>
                                    <p className="eyebrow">Reserva de gravação</p>
                                    <p className="podcorte-cta-title">Sua história conecta. Sua rede cresce.</p>
                                    <p className="podcorte-cta-copy">Garanta sua data no StuJhu e consolide sua autoridade em uma rede de oportunidades empresariais. Vagas limitadas.</p>
                                </div>
                                <a className="button podcorte-cta-button" href={podcorteWhatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Reservar minha gravação no PodCorte pelo WhatsApp (abre em nova aba)">
                                    Reservar minha gravação
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <WhatsAppButton />
        </>
    );
}
