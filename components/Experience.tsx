'use client';

import { useEffect, useRef } from 'react';
import { experienceAcabamentoVaporPhoto, experienceConexaoPhoto, podcorteEpisodePhoto1, podcorteEpisodePhoto4, podcorteEpisodePhoto5, podcorteEpisodePhoto9 } from '@/lib/newPhotos';
import { LongArrowRight, Photo } from './ui';

const frames = [
    { src: podcorteEpisodePhoto9, title: 'Conversa', alt: 'Jhulliano e Lucas Martins rindo durante a gravação no StuJhu' },
    { src: podcorteEpisodePhoto5, title: 'Histórias', alt: 'Jhulliano e Jorge sorrindo para a câmera no StuJhu' },
    { src: podcorteEpisodePhoto4, title: 'Presença', alt: 'Bryan William durante gravação no StuJhu' },
    { src: experienceConexaoPhoto, title: 'Conexão', alt: 'Lucas Martins sorrindo durante gravação no StuJhu' },
    { src: experienceAcabamentoVaporPhoto, title: 'Acabamento', alt: 'Barba com toalha quente, navalha e vapor no StuJhu' },
    { src: podcorteEpisodePhoto1, title: 'Resultado', alt: 'Moisés Marques sorrindo com cabelo e barba finalizados no StuJhu' },
];

export default function Experience() {
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        let animationFrameId: number;
        let isInteracting = false;
        let resumeTimeout: ReturnType<typeof setTimeout>;
        let isVisible = false;

        const isMobileOrTablet = () => window.innerWidth < 1100;

        // Auto-glide loop for mobile/tablet (right to left continuous scroll)
        const scrollStep = () => {
            if (isMobileOrTablet() && isVisible && !isInteracting) {
                const firstFrame = track.children[0] as HTMLElement | undefined;
                const firstClone = track.children[frames.length] as HTMLElement | undefined;
                const firstSetWidth = firstFrame && firstClone ? firstClone.offsetLeft - firstFrame.offsetLeft : track.scrollWidth / 2;
                if (firstSetWidth > 0) {
                    viewport.scrollLeft += 0.85;
                    if (viewport.scrollLeft >= firstSetWidth) {
                        viewport.scrollLeft -= firstSetWidth;
                    }
                }
            }
            animationFrameId = requestAnimationFrame(scrollStep);
        };

        const onInteractionStart = () => {
            isInteracting = true;
            clearTimeout(resumeTimeout);
        };

        const onInteractionEnd = () => {
            clearTimeout(resumeTimeout);
            resumeTimeout = setTimeout(() => {
                isInteracting = false;
            }, 1800);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
            },
            { threshold: 0.1 }
        );
        observer.observe(viewport);

        viewport.addEventListener('touchstart', onInteractionStart, { passive: true });
        viewport.addEventListener('touchend', onInteractionEnd, { passive: true });
        viewport.addEventListener('touchcancel', onInteractionEnd, { passive: true });
        viewport.addEventListener('pointerdown', onInteractionStart, { passive: true });
        viewport.addEventListener('pointerup', onInteractionEnd, { passive: true });

        animationFrameId = requestAnimationFrame(scrollStep);

        return () => {
            cancelAnimationFrame(animationFrameId);
            clearTimeout(resumeTimeout);
            observer.disconnect();
            viewport.removeEventListener('touchstart', onInteractionStart);
            viewport.removeEventListener('touchend', onInteractionEnd);
            viewport.removeEventListener('touchcancel', onInteractionEnd);
            viewport.removeEventListener('pointerdown', onInteractionStart);
            viewport.removeEventListener('pointerup', onInteractionEnd);
        };
    }, []);

    return (
        <section id="experiencia" className="experience" aria-labelledby="experience-title">
            <div className="experience-heading">
                <p className="eyebrow">Experiência</p>
                <h2 id="experience-title">Mais que<br /><em>um corte.</em></h2>
                <div className="gallery-direction" aria-hidden="true"><span>01 / 06</span><LongArrowRight /></div>
            </div>
            <div 
                ref={viewportRef} 
                className="experience-viewport" 
                tabIndex={0} 
                role="region" 
                aria-label="Galeria: conversa, histórias, presença, conexão, acabamento e resultado. Use as setas para navegar." 
                data-cursor="ARRASTE"
            >
                <div ref={trackRef} className="experience-track">
                    {/* Primary frames */}
                    {frames.map((frame, index) => (
                        <figure key={`frame-${frame.title}`} className={`experience-frame experience-frame-${index + 1}`}>
                            <Photo 
                                src={frame.src} 
                                alt={frame.alt} 
                                sizes="(max-width: 700px) 76vw, (max-width: 1099px) 50vw, 360px" 
                            />
                            <figcaption><span>0{index + 1}</span>{frame.title}</figcaption>
                        </figure>
                    ))}
                    {/* Cloned frames for seamless loop on mobile and tablet */}
                    {frames.map((frame, index) => (
                        <figure key={`clone-${frame.title}`} className={`experience-frame experience-frame-${index + 1} is-clone`} aria-hidden="true">
                            <Photo 
                                src={frame.src} 
                                alt="" 
                                sizes="(max-width: 700px) 76vw, (max-width: 1099px) 50vw, 360px" 
                            />
                            <figcaption><span>0{index + 1}</span>{frame.title}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
            <div className="experience-progress metal-line" aria-hidden="true"><span className="experience-progress-fill" /></div>
        </section>
    );
}
