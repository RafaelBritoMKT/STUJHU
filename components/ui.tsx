import Image from 'next/image';
import { bookingUrl } from '@/lib/assets';
import ExternalArrow from './ExternalArrow';

/* ── SVG Icon Components ── */

/** Down arrow – used for "scroll down" CTA in hero */
export function ArrowDown({ className = 'arrow arrow-down' }: { className?: string }) {
    return (
        <span className={className} aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
        </span>
    );
}

/** Up arrow – used for "back to top" */
export function ArrowUp({ className = 'arrow arrow-up' }: { className?: string }) {
    return (
        <span className={className} aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        </span>
    );
}

/** Right arrow – used for inline text links (e.g. "Assistir no YouTube") */
export function ArrowRight({ className = 'arrow arrow-right' }: { className?: string }) {
    return (
        <span className={className} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
        </span>
    );
}

/** Long right arrow – used for gallery direction indicator */
export function LongArrowRight({ className = 'arrow arrow-long' }: { className?: string }) {
    return (
        <span className={className} aria-hidden="true">
            <svg width="28" height="14" viewBox="0 0 36 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M2 8h30M26 3l6 5-6 5" />
            </svg>
        </span>
    );
}

/** Play triangle icon – used for video play button */
export function PlayIcon({ className = 'play-icon' }: { className?: string }) {
    return (
        <span className={className} aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M6 4l15 8-15 8V4z" />
            </svg>
        </span>
    );
}

export function BookingLink({ children = 'Agendar horário', className = '' }: {
    children?: React.ReactNode;
    className?: string;
}) {
    return <a className={`button ${className}`} href={bookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`${typeof children === 'string' ? children : 'Agendar horário'} (abre em nova aba)`}>{children}<ExternalArrow /></a>;
}
export function Photo({ src, alt, className = '', hero = false, sizes = '(max-width: 700px) 90vw, 48vw' }: {
    src: string;
    alt: string;
    className?: string;
    hero?: boolean;
    sizes?: string;
}) {
    // Hero carrega eager com prioridade alta, sem preload no head: as fotos são
    // data URI e o preload empurrava title/og para depois de 160 KB no HTML,
    // quebrando a prévia de compartilhamento do WhatsApp.
    return <div className={`photo ${className}`}><Image src={src} alt={alt} fill sizes={sizes} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} quality={90}/></div>;
}
export function Lines({ lines, className = '' }: {
    lines: string[];
    className?: string;
}) {
    return <span className={`lines ${className}`}>{lines.map((line) => <span className="line-mask" key={line}><span className="line-inner">{line}</span></span>)}</span>;
}
