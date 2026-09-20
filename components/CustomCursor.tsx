'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
export default function CustomCursor() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const mm = gsap.matchMedia();
        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
            const el = ref.current;
            if (!el)
                return;
            const x = gsap.quickTo(el, 'x', { duration: 0.18, ease: 'power3.out' });
            const y = gsap.quickTo(el, 'y', { duration: 0.18, ease: 'power3.out' });
            const move = (event: PointerEvent) => {
                x(event.clientX); y(event.clientY); el.style.opacity = '1';
                const target = event.target instanceof Element ? event.target : null;
                const special = target?.closest<HTMLElement>('[data-cursor]');
                const button = target?.closest('button, .button');
                const label = special?.dataset.cursor || (!button && target?.closest('a') ? 'VER' : '');
                el.dataset.active = label ? 'true' : 'false';
                el.dataset.button = button && !label ? 'true' : 'false';
                el.textContent = label;
            };
            const hide = () => { el.style.opacity = '0'; };
            document.addEventListener('pointermove', move, { passive: true });
            document.addEventListener('pointerleave', hide);
            window.addEventListener('blur', hide);
            return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', hide); window.removeEventListener('blur', hide); gsap.killTweensOf(el); };
        });
        return () => mm.revert();
    }, []);
    return <div ref={ref} className="custom-cursor" aria-hidden="true"/>;
}
