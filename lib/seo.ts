/**
 * Central SEO configuration for the portfolio.
 *
 * Every page's title, description, canonical URL, Open Graph / Twitter
 * card and JSON-LD structured data are derived from this single file so
 * the metadata stays consistent across the whole site.
 *
 * Set NEXT_PUBLIC_SITE_URL in the environment if the site is ever served
 * from a custom domain instead of the default Vercel URL below.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://frk-sarkar.vercel.app').replace(/\/+$/, '');

export const SITE_NAME = 'Omar Faruk Sarkar';
export const SITE_HANDLE = '@frk_sarkar';
export const SITE_EMAIL = 'frksarkar1@gmail.com';

export const DEFAULT_TITLE = 'Omar Faruk Sarkar | Full-Stack Engineer';
export const DEFAULT_DESCRIPTION =
	'Omar Faruk Sarkar is a Full-Stack Engineer building modern, responsive and user-focused web applications with React, Next.js and Node.js.';

export const DEFAULT_KEYWORDS = [
	'Omar Faruk Sarkar',
	'frk-sarkar',
	'Full-Stack Engineer',
	'Software Engineer',
	'Frontend Engineer',
	'Backend Engineer',
	'React Engineer',
	'Next.js Engineer',
	'React',
	'Next.js',
	'TypeScript',
	'Node.js',
	'Portfolio',
].join(', ');

export const SOCIAL_LINKS = {
	facebook: 'https://www.facebook.com/frksarkar',
	github: 'https://github.com/frksarkar',
	linkedin: 'https://www.linkedin.com/in/frk-sarkar/',
	twitter: 'https://x.com/frk_sarkar',
};

export interface OgImage {
	url: string;
	width: number;
	height: number;
	alt: string;
	type: string;
}

export const DEFAULT_OG_IMAGE: OgImage = {
	url: '/og-image.jpg',
	width: 1200,
	height: 630,
	alt: 'Omar Faruk Sarkar — Full-Stack Engineer',
	type: 'image/jpeg',
};

export interface PageSeo {
	title: string;
	description: string;
	/** Route path, e.g. '/about'. The home page is '/'. */
	path: string;
	type: 'website' | 'profile';
	/** Short label used in the breadcrumb structured data. */
	breadcrumbLabel?: string;
	noindex?: boolean;
}

export const PAGE_SEO: Record<string, PageSeo> = {
	'/': {
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		path: '/',
		type: 'website',
	},
	'/about': {
		title: 'About | Omar Faruk Sarkar — Full-Stack Engineer',
		description:
			'About Omar Faruk Sarkar, a Full-Stack Engineer skilled in React, Next.js, TypeScript, Node.js and MongoDB. See his skills, experience and credentials.',
		path: '/about',
		type: 'profile',
		breadcrumbLabel: 'About',
	},
	'/services': {
		title: 'Services | Omar Faruk Sarkar — Full-Stack Engineer',
		description:
			'Full-Stack Engineer services: AI automation, cloud solutions, enterprise-grade applications, and frontend & backend development with Next.js, React, Node.js and MongoDB.',
		path: '/services',
		type: 'website',
		breadcrumbLabel: 'Services',
	},
	'/work': {
		title: 'Projects & Work | Omar Faruk Sarkar — Full-Stack Engineer',
		description:
			"Explore Omar Faruk Sarkar's portfolio projects — real-world web applications built with React, Next.js, Node.js and modern JavaScript technologies.",
		path: '/work',
		type: 'website',
		breadcrumbLabel: 'Work',
	},
	'/contact': {
		title: 'Contact | Omar Faruk Sarkar — Full-Stack Engineer',
		description:
			'Contact Omar Faruk Sarkar, Full-Stack Engineer, for freelance work and new opportunities. Have a project in mind? Get in touch for fast, reliable communication.',
		path: '/contact',
		type: 'website',
		breadcrumbLabel: 'Contact',
	},
	'/testimonials': {
		title: 'Testimonials | Omar Faruk Sarkar — Full-Stack Engineer',
		description:
			'What clients say about working with Omar Faruk Sarkar, a Full-Stack Engineer who builds responsive, scalable and user-focused web applications.',
		path: '/testimonials',
		type: 'website',
		breadcrumbLabel: 'Testimonials',
	},
	'/future': {
		title: 'Coming Soon | Omar Faruk Sarkar',
		description: 'This page is under construction. Stay tuned for updates from Omar Faruk Sarkar, Full-Stack Engineer.',
		path: '/future',
		type: 'website',
		noindex: true,
	},
};

/** Pages that search engines should discover (used for the XML sitemap). */
export const SITEMAP_ROUTES: Array<{ path: string; changeFrequency: string; priority: number }> = [
	{ path: '/', changeFrequency: 'weekly', priority: 1.0 },
	{ path: '/about', changeFrequency: 'monthly', priority: 0.9 },
	{ path: '/work', changeFrequency: 'weekly', priority: 0.9 },
	{ path: '/services', changeFrequency: 'monthly', priority: 0.8 },
	{ path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
	{ path: '/testimonials', changeFrequency: 'monthly', priority: 0.6 },
];

export function getPageSeo(pathname: string): PageSeo {
	return PAGE_SEO[pathname] ?? PAGE_SEO['/'];
}

export function isKnownRoute(pathname: string): boolean {
	return pathname in PAGE_SEO;
}

export function absoluteUrl(path: string): string {
	if (path.startsWith('http')) return path;
	return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;

/** Schema.org Person describing the site owner (rendered site-wide). */
export const personJsonLd = {
	'@type': 'Person',
	'@id': personId,
	name: SITE_NAME,
	alternateName: 'frk-sarkar',
	url: `${SITE_URL}/`,
	image: absoluteUrl('/avatar.png'),
	jobTitle: 'Full-Stack Engineer',
	description: DEFAULT_DESCRIPTION,
	email: `mailto:${SITE_EMAIL}`,
	sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.twitter, SOCIAL_LINKS.github],
	knowsAbout: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
};

/** Schema.org WebSite describing this portfolio. */
export const websiteJsonLd = {
	'@type': 'WebSite',
	'@id': websiteId,
	name: SITE_NAME,
	alternateName: 'frk-sarkar portfolio',
	url: `${SITE_URL}/`,
	inLanguage: 'en',
	author: { '@id': personId },
	publisher: { '@id': personId },
};

/** Schema.org BreadcrumbList for sub-pages (Home › Page). */
export function breadcrumbJsonLd(page: PageSeo) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: 'Home',
				item: `${SITE_URL}/`,
			},
			{
				'@type': 'ListItem',
				position: 2,
				name: page.breadcrumbLabel ?? page.title,
				item: absoluteUrl(page.path),
			},
		],
	};
}

/** Schema.org WebPage for the current route. */
export function webpageJsonLd(page: PageSeo) {
	return {
		'@type': 'WebPage',
		'@id': `${absoluteUrl(page.path)}#webpage`,
		url: absoluteUrl(page.path),
		name: page.title,
		description: page.description,
		inLanguage: 'en',
		isPartOf: { '@id': websiteId },
		about: { '@id': personId },
	};
}

/** Full JSON-LD graph rendered on every page (Person + WebSite + WebPage [+ Breadcrumb]). */
export function buildJsonLdGraph(page: PageSeo) {
	const graph: Array<Record<string, unknown>> = [personJsonLd, websiteJsonLd, webpageJsonLd(page)];
	if (page.path !== '/' && page.breadcrumbLabel) {
		graph.push(breadcrumbJsonLd(page));
	}
	return {
		'@context': 'https://schema.org',
		'@graph': graph,
	};
}
