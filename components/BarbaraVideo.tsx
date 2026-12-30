'use client';

import { useEffect, useRef, useState } from 'react';

type BarbaraVideoProps = {
    variant: 'liberacao' | 'procedimentos' | 'massagem-original' | 'limpeza-original';
    poster: string;
    title: string;
    description: string;
};

export default function BarbaraVideo({ variant, poster, title, description }: BarbaraVideoProps) {
    const shellRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const visibleRef = useRef(false);
    const loadingRef = useRef(false);
    const [src, setSrc] = useState<string>();
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        const shell = shellRef.current;
        if (!shell) return;

        const load = async () => {
            if (loadingRef.current) return;
            loadingRef.current = true;
            try {
                if (variant === 'liberacao') {
                    const { barbaraLiberacaoVideo } = await import('@/lib/barbaraVideoLiberacao');
                    setSrc(barbaraLiberacaoVideo);
                } else if (variant === 'massagem-original') {
                    const { barbaraMassagemOriginalVideo } = await import('@/lib/barbaraVideoMassagemOriginal');
                    setSrc(barbaraMassagemOriginalVideo);
                } else if (variant === 'limpeza-original') {
                    const { barbaraLimpezaOriginalVideo } = await import('@/lib/barbaraVideoLimpezaOriginal');
                    setSrc(barbaraLimpezaOriginalVideo);
                } else {
                    const { barbaraProcedimentosVideo } = await import('@/lib/barbaraVideoProcedimentos');
                    setSrc(barbaraProcedimentosVideo);
                }
            } catch {
                loadingRef.current = false;
            }
        };

        const loadObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    void load();
                    loadObserver.disconnect();
                }
            },
            { rootMargin: '800px 0px' },
        );
        loadObserver.observe(shell);

        const playObserver = new IntersectionObserver(
            ([entry]) => {
                visibleRef.current = entry.isIntersecting;
                const element = videoRef.current;
                if (!element) return;
                if (entry.isIntersecting) {
                    element.play().catch(() => undefined);
                } else {
                    element.pause();
                }
            },
            { threshold: 0.35 },
        );
        playObserver.observe(shell);

        return () => {
            loadObserver.disconnect();
            playObserver.disconnect();
        };
    }, [variant]);

    useEffect(() => {
        const element = videoRef.current;
        if (!element || !src) return;
        element.muted = true;
        if (visibleRef.current) {
            element.play().catch(() => undefined);
        }
    }, [src]);

    const toggleAudio = () => {
        const element = videoRef.current;
        if (!element) return;
        element.muted = !element.muted;
        setMuted(element.muted);
        if (!element.muted) {
            element.play().catch(() => undefined);
        }
    };

    return (
        <article className="barbara-video-card">
            <div ref={shellRef} className="video-shell barbara-video-shell metal-border has-started">
                <video
                    ref={videoRef}
                    src={src}
                    poster={poster}
                    muted={muted}
                    loop
                    playsInline
                    preload="none"
                    tabIndex={-1}
                    aria-label={`Vídeo da Barbara Liecheski em atendimento de ${title.toLowerCase()}`}
                />
                <button
                    type="button"
                    className="barbara-audio-toggle"
                    onClick={toggleAudio}
                    aria-pressed={!muted}
                    aria-label={muted ? 'Ligar o áudio do vídeo' : 'Desligar o áudio do vídeo'}
                >
                    {muted ? 'Ligar som' : 'Desligar som'}
                </button>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
}
