import { esteticaClientPhoto, esteticaProfessionalPhoto } from '@/lib/esteticaPhotos';

export default function Estetica() {
    return (
        <>
            <section className="professional section estetica-professional" id="estetica" aria-labelledby="estetica-title">
                <div className="photo professional-photo estetica-photo reveal-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={esteticaProfessionalPhoto} alt="Barbara Liecheski, esteticista do StuJhu" />
                </div>
                <div className="professional-copy">
                    <div className="editorial-header">
                        <p className="eyebrow">Estética · Profissional</p>
                        <span className="editorial-line metal-line" aria-hidden="true" />
                    </div>
                    <div className="professional-signature-badge">
                        <h2 id="estetica-title" className="signature-calligraphy">
                            Barbara Liecheski
                        </h2>
                    </div>
                    <p className="professional-description" data-copy>
                        Cuidado que vai além da pele.
                    </p>
                    <div className="professional-signature">
                        <span>Esteticista</span>
                        <span className="signature-dot" />
                    </div>
                </div>
            </section>

            <section id="estetica-clientes" className="stories section light estetica-clients" aria-labelledby="estetica-clients-title">
                <div className="stories-heading">
                    <p className="eyebrow">Clientes</p>
                    <h2 id="estetica-clients-title" data-reveal>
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
                        <img src={esteticaClientPhoto} alt="Cliente em atendimento de estética com Barbara Liecheski no StuJhu" />
                    </div>
                </div>
                <div className="rating" role="img" aria-label="5,0 de 5, em 92 avaliações no Google">
                    <span className="rating-value" aria-hidden="true">5,0</span>
                    <span className="stars metal-text" aria-hidden="true">★★★★★</span>
                    <p aria-hidden="true">92 avaliações<br />no Google</p>
                    <span className="google-mark" aria-hidden="true">G</span>
                </div>
            </section>
        </>
    );
}
