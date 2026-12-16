import type { GetServerSideProps } from 'next';

import { absoluteUrl, SITEMAP_ROUTES } from '../lib/seo';

/**
 * Dynamic XML sitemap served at /sitemap.xml.
 * Routes come from SITEMAP_ROUTES in lib/seo.ts — add a page there and it
 * appears in the sitemap automatically. The placeholder page (/future)
 * is intentionally excluded because it is noindex.
 */
const Sitemap = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
	const lastmod = new Date().toISOString().slice(0, 10);

	const urls = SITEMAP_ROUTES.map(
		(route) => `  <url>
    <loc>${absoluteUrl(route.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changeFrequency}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`
	).join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	res.setHeader('Content-Type', 'text/xml');
	res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
	res.write(xml);
	res.end();

	return { props: {} };
};

export default Sitemap;
