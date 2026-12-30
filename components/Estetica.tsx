import { barbaraWorkPhoto2 } from '@/lib/newPhotos';

export default function Estetica() {
    return (
        <>
            <section className="estetica-full" id="estetica" aria-labelledby="estetica-title">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="estetica-full-photo" src={barbaraWorkPhoto2} alt="Barbara Liecheski em atendimento de massoterapia no StuJhu" />
                <div className="estetica-full-overlay">
                    <p className="eyebrow">Estética &amp; Bem-Estar</p>
                    <h2 id="estetica-title" className="signature-calligraphy">Barbara Liecheski</h2>
                    <p className="estetica-full-role">Esteticista e Massoterapeuta</p>
                    <a className="button estetica-full-button" href="/estetica">Conheça a Bárbara</a>
                </div>
            </section>

        </>
    );
}
