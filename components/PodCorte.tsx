'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { assets } from '@/lib/assets';
import { PlayIcon } from './ui';
import ExternalArrow from './ExternalArrow';

export default function PodCorte() {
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
            setError('Não foi possível iniciar automaticamente. Tente clicar no player ou assista no YouTube.');
        }
    };

    return (
        <section id="podcorte" className="podcorte section" aria-labelledby="podcorte-title">
            <div className="podcorte-heading">
                <h2 id="podcorte-title" data-reveal>
                    <span className="line-mask"><span className="line-inner">PodCorte<span className="olive-dot">.</span></span></span>
                </h2>
                <p>Conversas reais<br />sobre pessoas reais.</p>
            </div>
            <div 
                className={`video-shell metal-border${started ? ' has-started' : ''}`}
                onClick={!started ? play : undefined}
                role={!started ? 'button' : undefined}
                tabIndex={!started ? 0 : undefined}
                onKeyDown={!started ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } } : undefined}
                aria-label={!started ? 'Clique para reproduzir o vídeo do PodCorte' : undefined}
            >
                <video
                    ref={videoRef}
                    src={assets.video}
                    poster={assets.videoPoster}
                    controls={started}
                    playsInline
                    preload="metadata"
                    tabIndex={started ? 0 : -1}
                    aria-label="PodCorte — conversas reais sobre pessoas reais. Player de vídeo com áudio e controles."
                    onPlay={() => setStarted(true)}
                    onEnded={() => setStarted(false)}
                    onError={() => { setPending(false); setError('Vídeo indisponível no navegador. Assista no YouTube.'); }}
                />
                {!started && (
                    <>
                        <div
                            className="video-poster"
                            aria-hidden="true"
                            style={{ backgroundImage: `url("${assets.videoPoster}")` }}
                        />
                        <button
                            className="video-play"
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                play();
                            }}
                            disabled={pending}
                            aria-busy={pending}
                            data-cursor="PLAY"
                            aria-label={pending ? 'Carregando PodCorte' : 'Reproduzir PodCorte com áudio'}
                        >
                            <PlayIcon />
                            <span className="play-label">PLAY</span>
                        </button>
                    </>
                )}
            </div>
            <div className="podcorte-bottom">
                <p role="status">{error}</p>
                <div className="podcorte-actions">
                    <Link className="button podcorte-reserve-button" href="/podcorte">
                        Reservar gravação
                    </Link>
                    <a className="text-link" href="https://www.youtube.com/@barbeirojhu" target="_blank" rel="noopener noreferrer">
                        Assistir no YouTube <ExternalArrow className="arrow arrow-external" />
                    </a>
                </div>
            </div>
        </section>
    );
}
