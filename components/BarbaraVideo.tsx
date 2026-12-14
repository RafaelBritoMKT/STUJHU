'use client';

import { useRef, useState } from 'react';
import { PlayIcon } from './ui';

type BarbaraVideoProps = {
    src: string;
    poster: string;
    title: string;
    description: string;
};

export default function BarbaraVideo({ src, poster, title, description }: BarbaraVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');

    const play = async () => {
        const element = videoRef.current;
        if (!element) return;
        setPending(true);
        setError('');
        try {
            await element.play();
            setStarted(true);
            setPending(false);
            element.focus();
        } catch {
            setPending(false);
            setError('Não foi possível iniciar o vídeo automaticamente. Toque no player para tentar de novo.');
        }
    };

    return (
        <article className="barbara-video-card">
            <div
                className={`video-shell barbara-video-shell metal-border${started ? ' has-started' : ''}`}
                onClick={!started ? play : undefined}
                role={!started ? 'button' : undefined}
                tabIndex={!started ? 0 : undefined}
                onKeyDown={!started ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        play();
                    }
                } : undefined}
                aria-label={!started ? `Clique para reproduzir o vídeo ${title}` : undefined}
            >
                <video
                    ref={videoRef}
                    src={src}
                    poster={poster}
                    controls={started}
                    playsInline
                    preload="metadata"
                    tabIndex={started ? 0 : -1}
                    aria-label={`Vídeo da Barbara Liecheski explicando ${title}. Player com áudio e controles.`}
                    onPlay={() => setStarted(true)}
                    onEnded={() => setStarted(false)}
                    onError={() => {
                        setPending(false);
                        setError('Vídeo indisponível neste navegador no momento.');
                    }}
                />
                {!started && (
                    <>
                        <div className="video-poster" aria-hidden="true" style={{ backgroundImage: `url("${poster}")` }} />
                        <button
                            className="video-play"
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                play();
                            }}
                            disabled={pending}
                            aria-busy={pending}
                            data-cursor="PLAY"
                            aria-label={pending ? `Carregando vídeo ${title}` : `Reproduzir vídeo ${title} com áudio`}
                        >
                            <PlayIcon />
                            <span className="play-label">PLAY</span>
                        </button>
                    </>
                )}
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <p role="status" className="barbara-video-error">{error}</p>
        </article>
    );
}
