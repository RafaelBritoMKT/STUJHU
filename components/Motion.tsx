'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '@/hooks/useLenis';

export default function Motion() {
    const introduced = useRef(false);
    const lenis = useLenis();


    useEffect(() => {
        if (!window.location.hash) return;
        const alignHash = () => {
            const target = document.querySelector<HTMLElement>(window.location.hash);
            if (!target) return;
            const headerHeight = window.innerWidth <= 1023 ? 68 : 76;
            const extra = window.innerWidth > 1023 && window.location.hash === '#servicos' ? 110 : 0;
            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + extra;
            if (lenis.current) lenis.current.scrollTo(top, { immediate: true });
            else window.scrollTo({ top, behavior: 'instant' });
        };
        const timers = [120, 650, 1400].map((delay) => window.setTimeout(alignHash, delay));
        window.addEventListener('load', alignHash, { once: true });
        return () => {
            timers.forEach((timer) => window.clearTimeout(timer));
            window.removeEventListener('load', alignHash);
        };
    }, [lenis]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();

        // Defer setup one frame so React's development effect check cannot consume the intro.
        const setupFrame = window.requestAnimationFrame(() => media.add({
            motion: '(prefers-reduced-motion: no-preference)',
            desktop: '(min-width: 1100px)',
            mobile: '(max-width: 1099px)',
        }, (context) => {
            const motion = Boolean(context.conditions?.motion);
            const desktop = Boolean(context.conditions?.desktop);
            const cleanup: (() => void)[] = [];
            const track = document.querySelector<HTMLElement>('.experience-track');
            const viewport = document.querySelector<HTMLElement>('.experience-viewport');
            const progress = document.querySelector<HTMLElement>('.experience-progress-fill');
            const frames = gsap.utils.toArray<HTMLElement>('.experience-frame:not(.is-clone)');
            const travel = () => track && viewport ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0;
            const progressValue = (value: number) => (1 + value * Math.max(0, frames.length - 1)) / Math.max(1, frames.length);

            if (viewport && progress && (!desktop || !motion || travel() <= 1)) {
                const previousTransform = progress.style.transform;
                const updateProgress = () => {
                    const distance = travel();
                    const fraction = distance > 1 ? Math.min(1, Math.max(0, viewport.scrollLeft / distance)) : 1;
                    progress.style.transform = `scaleX(${progressValue(fraction)})`;
                };
                const observer = new ResizeObserver(updateProgress);
                observer.observe(viewport);
                if (track) observer.observe(track);
                viewport.addEventListener('scroll', updateProgress, { passive: true });
                updateProgress();
                cleanup.push(() => {
                    observer.disconnect();
                    viewport.removeEventListener('scroll', updateProgress);
                    progress.style.transform = previousTransform;
                });
            }

            if (!motion) return () => cleanup.forEach((dispose) => dispose());

            if (!introduced.current && window.scrollY < 100 && !window.location.hash) {
                introduced.current = true;
                const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
                intro
                    .set('.preloader', { display: 'flex' })
                    .fromTo('.preloader-line span', { scaleX: 0 }, { scaleX: 1, duration: 0.46 })
                    .fromTo('.preloader-dot', { scale: 0 }, { scale: 1, duration: 0.12 })
                    .to('.preloader', { yPercent: -100, duration: 0.4, ease: 'power3.inOut' })
                    .set('.preloader', { display: 'none' })
                    .fromTo('.hero-photo', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.85 })
                    .fromTo('.hero-eyebrow', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45 }, '-=0.4')
                    .fromTo('.hero h1 .line-mask:not(:last-child) .line-inner', { yPercent: 115 }, { yPercent: 0, duration: 0.65, stagger: 0.18 }, '-=0.3')
                    .fromTo('.hero h1 .line-mask:last-child .line-inner', { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, '+=0.05')
                    .fromTo('.hero-subtitle', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 })
                    .fromTo('.hero-actions', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, '-=0.15')
                    .fromTo('.hero-scroll-indicator', { opacity: 0 }, { opacity: 0.75, duration: 0.5 }, '-=0.2');
            }

            if (desktop && motion) {
                gsap.to('.hero-photo img', {
                    yPercent: 12,
                    scale: 1.04,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 0.6,
                    },
                });
                gsap.to('.hero-copy', {
                    yPercent: -8,
                    opacity: 0.35,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 0.6,
                    },
                });
            }

            gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((title) => {
                gsap.fromTo(title.querySelectorAll('.line-inner'), { yPercent: 112 }, {
                    yPercent: 0, stagger: 0.12, duration: 0.85, ease: 'power3.out',
                    scrollTrigger: { trigger: title, start: 'top 88%', once: true },
                });
            });
            gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((photo) => {
                gsap.fromTo(photo, { clipPath: 'inset(0 100% 0 0)' }, {
                    clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power3.inOut',
                    scrollTrigger: { trigger: photo, start: 'top 85%', once: true },
                });
            });
            gsap.fromTo('[data-copy]', { opacity: 0, y: 15 }, {
                opacity: 1, y: 0, duration: 0.7, stagger: 0.12,
                scrollTrigger: { trigger: '.professional-description', start: 'top 86%', once: true },
            });

            const manifesto = gsap.timeline({
                scrollTrigger: {
                    trigger: '.manifesto',
                    start: 'top 75%',
                    end: desktop ? 'bottom 85%' : 'top 20%',
                    scrub: desktop ? 0.7 : false,
                    once: !desktop,
                },
            });
            const manifestoLines = gsap.utils.toArray<HTMLElement>('.manifesto h2 .line-inner');
            manifesto
                .fromTo(manifestoLines, { yPercent: 115 }, {
                    yPercent: 0, stagger: 0.25, duration: 0.7, ease: 'power2.out',
                })
                .fromTo('.manifesto-figure .photo', { clipPath: 'inset(0 0 0 100%)' }, {
                    clipPath: 'inset(0 0 0 0%)', duration: 0.9, ease: 'power2.out',
                }, 0.1)
                .fromTo('.manifesto-bottom', { opacity: 0, y: 16 }, {
                    opacity: 1, y: 0, duration: 0.55, ease: 'power2.out',
                }, '-=0.2');

            gsap.fromTo('.video-shell', { scale: 0.98 }, {
                scale: 1, duration: 0.9,
                scrollTrigger: { trigger: '.podcorte', start: 'top 82%', end: 'top 20%', scrub: desktop ? 0.7 : false, once: !desktop },
            });
            gsap.fromTo('.video-play', { scale: 0.92 }, {
                scale: 1, duration: 0.5,
                scrollTrigger: { trigger: '.video-shell', start: 'top 78%', once: true },
            });

            if (desktop) {
                gsap.fromTo('.professional-photo img', { yPercent: -1, scale: 1.02 }, {
                    yPercent: 1, ease: 'none',
                    scrollTrigger: { trigger: '.professional', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
                });

                if (track && viewport && travel() > 1) {
                    gsap.set(viewport, { overflowX: 'hidden', scrollSnapType: 'none' });
                    viewport.scrollLeft = 0;
                    const horizontal = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: '.experience', start: 'top 78px',
                            end: () => `+=${Math.max(1, Math.min(travel() * 1.1, 1250))}`,
                            scrub: 0.7, pin: true, invalidateOnRefresh: true,
                        },
                    });
                    horizontal.to(track, { x: () => -travel(), duration: 1 }, 0);
                    horizontal.fromTo('.experience-frame img', { scale: 1 }, { scale: 1.04, duration: 1 }, 0);
                    horizontal.to(frames, { y: (index) => index % 2 ? -12 : 8, duration: 1 }, 0);
                    if (progress) horizontal.fromTo(progress, { scaleX: progressValue(0) }, { scaleX: 1, duration: 1 }, 0);

                    const trigger = horizontal.scrollTrigger!;
                    let drag: { x: number; scroll: number; pointerId: number } | null = null;
                    const scrollTo = (top: number) => {
                        const target = Math.max(trigger.start, Math.min(trigger.end, top));
                        if (lenis.current) lenis.current.scrollTo(target, { immediate: true });
                        else window.scrollTo({ top: target, behavior: 'instant' });
                    };
                    const down = (event: PointerEvent) => {
                        if (event.pointerType !== 'mouse' || event.button !== 0) return;
                        drag = { x: event.clientX, scroll: window.scrollY, pointerId: event.pointerId };
                        viewport.setPointerCapture(event.pointerId);
                        viewport.focus({ preventScroll: true });
                        event.preventDefault();
                    };
                    const move = (event: PointerEvent) => {
                        if (!drag) return;
                        scrollTo(drag.scroll + (drag.x - event.clientX) * (trigger.end - trigger.start) / Math.max(travel(), 1));
                    };
                    const up = () => {
                        if (drag && viewport.hasPointerCapture(drag.pointerId)) viewport.releasePointerCapture(drag.pointerId);
                        drag = null;
                    };
                    const key = (event: KeyboardEvent) => {
                        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
                        event.preventDefault();
                        const step = (trigger.end - trigger.start) / Math.max(1, frames.length - 1);
                        scrollTo(event.key === 'Home' ? trigger.start : event.key === 'End' ? trigger.end
                            : window.scrollY + (event.key === 'ArrowRight' ? step : -step));
                    };
                    viewport.addEventListener('pointerdown', down);
                    viewport.addEventListener('pointermove', move);
                    viewport.addEventListener('pointerup', up);
                    viewport.addEventListener('pointercancel', up);
                    viewport.addEventListener('lostpointercapture', up);
                    viewport.addEventListener('keydown', key);
                    cleanup.push(() => {
                        up();
                        viewport.removeEventListener('pointerdown', down);
                        viewport.removeEventListener('pointermove', move);
                        viewport.removeEventListener('pointerup', up);
                        viewport.removeEventListener('pointercancel', up);
                        viewport.removeEventListener('lostpointercapture', up);
                        viewport.removeEventListener('keydown', key);
                    });
                }

                const experienceExit = gsap.timeline({
                    scrollTrigger: { trigger: '.podcorte', start: 'top 95%', end: 'top 28%', scrub: 0.6 },
                });
                experienceExit
                    .to('.experience', { backgroundColor: '#090a09', '--experience-shade': 0.36, ease: 'none' }, 0)
                    .to('.experience-frame figcaption, .experience-progress', { opacity: 0.35, ease: 'none' }, 0);
                gsap.fromTo('.podcorte', { backgroundColor: '#141511' }, {
                    backgroundColor: '#090a09', ease: 'none',
                    scrollTrigger: { trigger: '.podcorte', start: 'top bottom', end: 'top 28%', scrub: true },
                });
                gsap.fromTo('.booking-art', { y: 20 }, {
                    y: 0, ease: 'none',
                    scrollTrigger: { trigger: '.booking', start: 'top bottom', end: 'top 30%', scrub: 0.5 },
                });
            } else {
                gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((photo) => {
                    gsap.fromTo(photo.querySelector('img'), { scale: 1.025 }, {
                        scale: 1, duration: 1.1, ease: 'power2.out',
                        scrollTrigger: { trigger: photo, start: 'top 88%', once: true },
                    });
                });
            }

            const refresh = () => ScrollTrigger.refresh();
            let active = true;
            document.fonts.ready.then(() => { if (active) refresh(); });
            window.addEventListener('load', refresh, { once: true });
            return () => {
                active = false;
                window.removeEventListener('load', refresh);
                cleanup.forEach((dispose) => dispose());
            };
        }));

        return () => {
            window.cancelAnimationFrame(setupFrame);
            media.revert();
        };
    }, [lenis]);

    return null;
}
