import { ogImageBase64 } from '@/lib/ogImage';

export const dynamic = 'force-static';

export function GET() {
    const bytes = Buffer.from(ogImageBase64, 'base64');
    return new Response(bytes, {
        headers: {
            'Content-Type': 'image/jpeg',
            'Content-Length': String(bytes.length),
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
}
