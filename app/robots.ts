import type { MetadataRoute } from 'next';

const siteUrl = 'https://stujhu.com.br';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/admin',
        },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
