import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope, Alex_Brush } from 'next/font/google';
import { assets } from '@/lib/assets';
import 'lenis/dist/lenis.css';
import './globals.css';
import './editorial-sections.css';

const editorial = Cormorant_Garamond({ variable: '--font-editorial', subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], display: 'swap' });
const sans = Manrope({ variable: '--font-body', subsets: ['latin'], display: 'swap' });
const signature = Alex_Brush({ variable: '--font-signature', subsets: ['latin'], weight: '400', display: 'swap' });

export const metadata: Metadata = {
    title: 'StuJhu | Estética Masculina Premium',
    description: 'StuJhu é um studio de estética masculina focado em técnica, cuidado, estilo e experiências que criam conexões.',
    icons: { icon: { url: assets.favicon, type: 'image/svg+xml', sizes: 'any' }, shortcut: assets.favicon },
    openGraph: { title: 'StuJhu | Estética Masculina Premium', description: 'O corte é apenas parte da experiência.', locale: 'pt_BR', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    return <html lang="pt-BR" className={`${editorial.variable} ${sans.variable} ${signature.variable}`}><body>{children}</body></html>;
}
