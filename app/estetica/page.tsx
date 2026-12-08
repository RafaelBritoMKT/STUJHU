import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { esteticaClientPhoto, esteticaProfessionalPhoto } from '@/lib/esteticaPhotos';

export const metadata: Metadata = {
    title: 'Estética | StuJhu',
    description: 'Estética no StuJhu com a profissional Bárbara: cuidado, técnica e presença.',
};

export default function EsteticaPage() {
    return (
        <>
            <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
            <Header />
            <main id="conteudo" tabIndex={-1}>
                <section className="professional section estetica-professional" id="profissional" aria-labelledby="estetica-professional-title">
                    <div className="photo professional-photo estetica-photo reveal-image">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={esteticaProfessionalPhoto} alt="Bárbara, profissional de estética do StuJhu, em atendimento" />
                    </div>
                    <div className="professional-copy">
                        <div className="editorial-header">
                            <p className="eyebrow">Estética · Profissional</p>
                            <span className="editorial-line metal-line" aria-hidden="true" />
                        </div>
                        <div className="professional-signature-badge">
                            <h1 id="estetica-professional-title" className="signature-calligraphy">
                                Bárbara
                            </h1>
                        </div>
                        <p className="professional-description">
                            Cuidado, técnica e presença<br />para transformar mais que o visual.
                        </p>
                        <div className="professional-signature">
                            <span>Esteticista</span>
                            <span className="signature-dot" />
                        </div>
                    </div>
                </section>

                <section id="clientes" className="stories section light" aria-labelledby="estetica-clients-title">
                    <div className="stories-heading">
                        <p className="eyebrow">Clientes</p>
                        <h2 id="estetica-clients-title">
                            <span className="line-mask"><span className="line-inner">Cuidado que</span></span>
                            <span className="line-mask"><span className="line-inner">se vê de perto.</span></span>
                        </h2>
                    </div>
                    <div className="story-copy">
                        <div className="story-statement">
                            <p>
                                <span>Cada atendimento tem um cuidado.</span>
                                <span>Cada cuidado gera confiança.</span>
                            </p>
                        </div>
                    </div>
                    <div className="story-image-block">
                        <div className="photo story-photo estetica-photo reveal-image">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={esteticaClientPhoto} alt="Cliente em atendimento de estética com Bárbara no StuJhu" />
                        </div>
                    </div>
                    <div className="rating" role="img" aria-label="5,0 de 5, em 92 avaliações no Google">
                        <span className="rating-value" aria-hidden="true">5,0</span>
                        <span className="stars metal-text" aria-hidden="true">★★★★★</span>
                        <p aria-hidden="true">92 avaliações<br />no Google</p>
                        <span className="google-mark" aria-hidden="true">G</span>
                    </div>
                </section>
            </main>
            <Footer />
            <div id="contato" aria-hidden="true" />
            <WhatsAppButton />
        </>
    );
}
