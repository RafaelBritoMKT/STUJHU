'use client';

import { useRef, useState } from 'react';
import { assets, podcorteWhatsappUrl } from '@/lib/assets';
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
                <a className="text-link" href="https://www.youtube.com/@barbeirojhu" target="_blank" rel="noopener noreferrer">
                    Assistir no YouTube <ExternalArrow className="arrow arrow-external" />
                </a>
            </div>
            <div className="podcorte-offer">
                <div className="podcorte-offer-intro">
                    <p className="eyebrow">Conexões que geram oportunidades</p>
                    <h3>Muito além de uma entrevista.</h3>
                    <div className="podcorte-offer-copy">
                        <p>O PodCorte foi desenhado dentro do StuJhu para transformar histórico profissional em autoridade de mercado e conexões concretas.</p>
                        <p className="podcorte-offer-note">Apresentação estruturada de quem você é, sua proposta de valor e seu diferencial competitivo.</p>
                    </div>
                </div>
                <ol className="podcorte-deliveries" aria-label="Pacote de entregas do PodCorte">
                    <li>
                        <span>01</span>
                        <h4>YouTube Master</h4>
                        <p>Episódio principal com narrativa completa sobre sua trajetória empresarial.</p>
                    </li>
                    <li>
                        <span>02</span>
                        <h4>3 Reels verticais</h4>
                        <p>Cortes de alto impacto publicados no Instagram ao longo da semana.</p>
                    </li>
                    <li>
                        <span>03</span>
                        <h4>Pós-produção</h4>
                        <p>Gravação em estúdio com captação, iluminação e edição de padrão cinema.</p>
                    </li>
                </ol>
                <div className="podcorte-network">
                    <div>
                        <p className="eyebrow">Comunidade de negócios</p>
                        <h3>Conexões que não terminam na gravação.</h3>
                    </div>
                    <div className="podcorte-network-copy">
                        <p>Você se torna parte ativa da rede do StuJhu, conectando-se diretamente com clientes, fundadores e tomadores de decisão.</p>
                        <p>Recomendação direta e qualificada de seus serviços perante novas demandas da comunidade. Conexões geram conexões: indicação confirmada gera bonificação na sua participação.</p>
                    </div>
                </div>
                <div className="podcorte-cta">
                    <div>
                        <p className="eyebrow">Reserva de gravação</p>
                        <p className="podcorte-cta-title">Sua história conecta. Sua rede cresce.</p>
                        <p className="podcorte-cta-copy">Garanta sua data no StuJhu e consolide sua autoridade em uma rede de oportunidades empresariais. Vagas limitadas.</p>
                    </div>
                    <a className="button podcorte-cta-button" href={podcorteWhatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Reservar minha gravação no PodCorte pelo WhatsApp (abre em nova aba)">
                        Reservar minha gravação <ExternalArrow className="arrow arrow-external" />
                    </a>
                </div>
            </div>
        </section>
    );
}
