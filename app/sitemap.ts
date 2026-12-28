import type { MetadataRoute } from 'next';

const siteUrl = 'https://stujhu.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: siteUrl,
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${siteUrl}/estetica`,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${siteUrl}/podcorte`,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
    ];
}
