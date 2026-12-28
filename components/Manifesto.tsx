'use client';

import { useEffect, useRef } from 'react';
import { assets } from '@/lib/assets';
import { studioEnvironmentPhoto } from '@/lib/feedbackPhotos';
import { studioChairPhoto, studioFacadePhoto, studioInteriorPhoto, studioShelvesPhoto } from '@/lib/newPhotos';
import { Lines, Photo } from './ui';

const studioPhotos = [
    {
        src: assets.studio,
        alt: 'Jhulliano de braços abertos mostrando o estúdio, entre cadeiras verdes, espelhos e iluminação geométrica',
        caption: 'STUJHU',
        note: 'Meu espaço.',
        featured: true,
    },
    {
        src: studioEnvironmentPhoto,
        alt: 'Interior do StuJhu com divisória de madeira, nichos com produtos, plantas e porta de vidro ao fundo',
        caption: 'O ESTÚDIO',
        note: 'Para relaxar.',
    },
    {
        src: studioChairPhoto,
        alt: 'Cadeira verde de barbearia diante do espelho e dos nichos de madeira do StuJhu',
        caption: 'A CADEIRA',
        note: 'Pronta para você.',
    },
    {
        src: studioShelvesPhoto,
        alt: 'Prateleiras de madeira do StuJhu com produtos, plantas e iluminação nos nichos',
        caption: 'OS DETALHES',
        note: 'Cada canto pensado.',
    },
    {
        src: studioInteriorPhoto,
        alt: 'Interior amplo do StuJhu com bancada, planta, cadeiras verdes e luz natural',
        caption: 'A LUZ',
        note: 'Espaço para respirar.',
    },
    {
        src: studioFacadePhoto,
        alt: 'Fachada do StuJhu com jardim, caminho de pedra e céu azul',
        caption: 'A CHEGADA',
        note: 'Bem-vindo ao StuJhu.',
    },
];

export default function Manifesto() {
    const trackRef = useRef<HTMLDivElement>(null);
    const interactingRef = useRef(false);
    const resumeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let frame = 0;
        let visible = false;
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.08 });
        observer.observe(track);
        const step = () => {
            if (visible && !interactingRef.current) {
                const half = track.scrollWidth / 2;
                track.scrollLeft += 0.7;
                if (half > 0 && track.scrollLeft >= half) track.scrollLeft -= half;
            }
            frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        return () => { cancelAnimationFrame(frame); observer.disconnect(); };
    }, []);

    function pauseAuto() {
        interactingRef.current = true;
        if (resumeRef.current) clearTimeout(resumeRef.current);
    }
    function resumeAuto() {
        if (resumeRef.current) clearTimeout(resumeRef.current);
        resumeRef.current = setTimeout(() => { interactingRef.current = false; }, 2200);
    }

    function move(direction: number) {
        const track = trackRef.current;
        if (!track) return;
        pauseAuto();
        const slide = track.children[0] as HTMLElement | undefined;
        const width = slide ? slide.offsetWidth : track.clientWidth;
        track.scrollBy({ left: direction * width, behavior: 'smooth' });
        resumeAuto();
    }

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
                        <p>
                            São mais de dez anos de profissão e liderando equipes, com a agenda cheia e a autoridade
                            construída no atendimento. Antes de abrir o StuJhu, passei por um período de oração e
                            reflexão, e foi ali que entendi o que eu queria construir. Aqui eu não quero só entregar
                            um corte. Quero que você se sinta em casa, conversando, relaxando e saindo daqui melhor
                            do que entrou.
                        </p>
                        <p className="manifesto-sign">Jhulliano Duarte, fundador do StuJhu</p>
                    </div>
                </div>
                <div className="manifesto-gallery">
                    <div
                        ref={trackRef}
                        className="manifesto-track"
                        tabIndex={0}
                        role="region"
                        aria-label="Fotos do estúdio. Rolagem automática, arraste ou use as setas para passar para o lado."
                        onPointerDown={pauseAuto}
                        onPointerUp={resumeAuto}
                        onPointerCancel={resumeAuto}
                        onTouchStart={pauseAuto}
                        onTouchEnd={resumeAuto}
                        onWheel={pauseAuto}
                    >
                        {[...studioPhotos, ...studioPhotos].map((photo, index) => (
                            <figure className={`manifesto-figure${photo.featured ? ' manifesto-figure-featured' : ''}`} key={`${photo.caption}-${index}`}>
                                <Photo src={photo.src} alt={photo.alt} sizes="(max-width: 700px) 82vw, (max-width: 1099px) 39vw, 410px" />
                                <figcaption>
                                    {photo.caption} <span>{photo.note}</span>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                    <div className="manifesto-gallery-nav" role="group" aria-label="Navegação das fotos do estúdio">
                        <button type="button" onClick={() => move(-1)} aria-label="Foto anterior do estúdio">
                            <svg viewBox="0 0 32 20" fill="none" aria-hidden="true" focusable="false">
                                <path d="M28 10H4m8-7-8 7 8 7" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                        </button>
                        <button type="button" onClick={() => move(1)} aria-label="Próxima foto do estúdio">
                            <svg viewBox="0 0 32 20" fill="none" aria-hidden="true" focusable="false">
                                <path d="M4 10h24m-8-7 8 7-8 7" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                        </button>
                        <span>Arraste para o lado</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
