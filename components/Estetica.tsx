import { esteticaProfessionalPhoto } from '@/lib/esteticaPhotos';
import { barbaraWorkPhoto1, barbaraWorkPhoto2, barbaraWorkPhoto3 } from '@/lib/newPhotos';

const barbaraWorkPhotos = [
    { src: barbaraWorkPhoto1, alt: 'Barbara Liecheski em atendimento de massoterapia no StuJhu' },
    { src: barbaraWorkPhoto2, alt: 'Barbara Liecheski trabalhando em foto em preto e branco no StuJhu' },
    { src: barbaraWorkPhoto3, alt: 'Barbara Liecheski em atendimento com água no StuJhu' },
];

export default function Estetica() {
    return (
        <>
            <section className="professional section estetica-professional" id="estetica" aria-labelledby="estetica-title">
                <div className="photo professional-photo estetica-photo reveal-image">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={esteticaProfessionalPhoto} alt="Barbara Liecheski, esteticista e massoterapeuta do StuJhu" />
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
                        <span>Esteticista e Massoterapeuta</span>
                        <span className="signature-dot" />
                    </div>
                    <a className="button estetica-page-button" href="/estetica">
                        Conheça a Barbara
                    </a>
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
                <div className="story-image-block estetica-work-gallery">
                    {barbaraWorkPhotos.map((photo, index) => (
                        <figure className={`estetica-work-figure estetica-work-figure-${index + 1}`} key={photo.alt}>
                            <div className="photo estetica-photo reveal-image">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={photo.src} alt={photo.alt} />
                            </div>
                        </figure>
                    ))}
                </div>
            </section>
        </>
    );
}
