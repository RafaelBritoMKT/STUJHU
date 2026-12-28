import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope, Alex_Brush } from 'next/font/google';
import { assets } from '@/lib/assets';
import 'lenis/dist/lenis.css';
import './globals.css';
import './editorial-sections.css';

const editorial = Cormorant_Garamond({ variable: '--font-editorial', subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], display: 'swap' });
const sans = Manrope({ variable: '--font-body', subsets: ['latin'], display: 'swap' });
const signature = Alex_Brush({ variable: '--font-signature', subsets: ['latin'], weight: '400', display: 'swap' });

const siteUrl = 'https://stujhu.com.br';
const shareTitle = 'StuJhu | Estética Autoral';
const shareDescription = 'Barbearia e estética em Anápolis com corte, barba, massoterapia e limpeza de pele. O corte é apenas parte da experiência.';
const shareImage = {
    url: `${siteUrl}/og-image.jpg`,
    width: 1200,
    height: 630,
    alt: 'StuJhu, estética autoral em Anápolis',
    type: 'image/jpeg',
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: shareTitle,
    description: shareDescription,
    applicationName: 'StuJhu',
    alternates: { canonical: siteUrl },
    icons: { icon: { url: assets.favicon, type: 'image/svg+xml', sizes: 'any' }, shortcut: assets.favicon },
    openGraph: {
        title: shareTitle,
        description: shareDescription,
        url: siteUrl,
        siteName: 'StuJhu',
        locale: 'pt_BR',
        type: 'website',
        images: [shareImage],
    },
    twitter: {
        card: 'summary_large_image',
        title: shareTitle,
        description: shareDescription,
        images: [shareImage],
    },
};
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    return <html lang="pt-BR" className={`${editorial.variable} ${sans.variable} ${signature.variable}`}><body>{children}</body></html>;
}
