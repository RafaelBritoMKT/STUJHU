'use client';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';
import { scrollToSection } from '@/lib/scrollToSection';
export function useLenis() {
    const instance = useRef<Lenis | null>(null);
    const reduced = useReducedMotion();
    useEffect(() => {
        if (reduced)
            return;
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({ duration: 0.95, smoothWheel: true, syncTouch: false, anchors: false, prevent: (node) => node.tagName === 'DIALOG' || node.classList.contains('experience-viewport') });
        instance.current = lenis;
        (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        const onAnchorClick = (event: MouseEvent) => {
            const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
            if (!anchor) return;
            // Mobile menu links close the dialog in their own React handler;
            // intercepting here would stop that handler from ever running.
            if (anchor.closest('#mobile-menu')) return;
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            event.stopPropagation();
            scrollToSection(event as unknown as React.MouseEvent<HTMLAnchorElement>, href, '/');
        };
        document.addEventListener('click', onAnchorClick, true);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        return () => { document.removeEventListener('click', onAnchorClick, true); instance.current = null; delete (window as unknown as { __lenis?: Lenis }).__lenis; gsap.ticker.remove(tick); lenis.destroy(); gsap.ticker.lagSmoothing(500, 33); };
    }, [reduced]);
    return instance;
}
