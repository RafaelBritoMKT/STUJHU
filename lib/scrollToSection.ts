type LenisLike = {
    scrollTo: (target: number, options?: { duration?: number; immediate?: boolean }) => void;
};

const sectionExtraOffset: Record<string, number> = {
    servicos: 110,
};

export function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, href: string, pathname: string | null) {
    if (!href.startsWith('#') || pathname !== '/') return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    event.preventDefault();
    const headerHeight = window.innerWidth <= 1023 ? 68 : 76;
    const extra = window.innerWidth > 1023 ? (sectionExtraOffset[href.slice(1)] ?? 0) : 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const top = Math.max(0, Math.min(maxScroll, target.getBoundingClientRect().top + window.scrollY - headerHeight + extra));
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (lenis) lenis.scrollTo(top, { duration: 0.95 });
    else window.scrollTo({ top, behavior: 'smooth' });
    window.history.pushState(null, '', href);
}
