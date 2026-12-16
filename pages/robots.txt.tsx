import type { GetServerSideProps } from 'next';

import { absoluteUrl } from '../lib/seo';

/**
 * Dynamic robots.txt served at /robots.txt.
 * Everything is crawlable; the placeholder /future page opts out via its
 * noindex meta tag instead (a robots.txt block would hide the noindex).
 */
const Robots = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
	const body = `# robots.txt for Omar Faruk Sarkar's portfolio
# See the XML sitemap for all public pages.

User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;

	res.setHeader('Content-Type', 'text/plain');
	res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
	res.write(body);
	res.end();

	return { props: {} };
};

export default Robots;
