'use client';

import { useEffect, useRef } from 'react';

type BarbaraVideoProps = {
    src: string;
    poster: string;
    title: string;
    description: string;
};

export default function BarbaraVideo({ src, poster, title, description }: BarbaraVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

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

    return (
        <article className="barbara-video-card">
            <div className="video-shell barbara-video-shell metal-border has-started">
                <video
                    ref={videoRef}
                    src={src}
                    poster={poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    tabIndex={-1}
                    aria-label={`Vídeo da Barbara Liecheski em atendimento de ${title.toLowerCase()}`}
                />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
}
