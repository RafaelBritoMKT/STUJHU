import Image from 'next/image';
import { bookingUrl } from '@/lib/assets';
export function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }
export function BookingLink({ children = 'Agendar horário', className = '' }: {
    children?: React.ReactNode;
    className?: string;
}) {
    return <a className={`button ${className}`} href={bookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`${typeof children === 'string' ? children : 'Agendar horário'} (abre em nova aba)`}>{children}<Arrow /></a>;
}
export function Photo({ src, alt, className = '', hero = false, sizes = '(max-width: 700px) 90vw, 48vw' }: {
    src: string;
    alt: string;
    className?: string;
    hero?: boolean;
    sizes?: string;
}) {
    return <div className={`photo ${className}`}><Image src={src} alt={alt} fill sizes={sizes} priority={hero} quality={90}/></div>;
}
export function Lines({ lines, className = '' }: {
    lines: string[];
    className?: string;
}) {
    return <span className={`lines ${className}`}>{lines.map((line) => <span className="line-mask" key={line}><span className="line-inner">{line}</span></span>)}</span>;
}
