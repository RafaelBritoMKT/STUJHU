'use client';

import { useEffect, useRef, useState } from 'react';

type BarbaraVideoProps = {
    src: string;
    poster: string;
    title: string;
    description: string;
};

export default function BarbaraVideo({ src, poster, title, description }: BarbaraVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        const element = videoRef.current;
        if (!element) return;

        element.muted = true;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.play().catch(() => undefined);
                } else {
                    element.pause();
                }
            },
            { threshold: 0.35 },
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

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
            <div className="video-shell barbara-video-shell metal-border has-started">
                <video
                    ref={videoRef}
                    src={src}
                    poster={poster}
                    autoPlay
                    muted={muted}
                    loop
                    playsInline
                    preload="metadata"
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
