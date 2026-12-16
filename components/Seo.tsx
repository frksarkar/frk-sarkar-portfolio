import Head from 'next/head';
import { useRouter } from 'next/router';

import {
	absoluteUrl,
	buildJsonLdGraph,
	DEFAULT_OG_IMAGE,
	DEFAULT_KEYWORDS,
	getPageSeo,
	isKnownRoute,
	SITE_EMAIL,
	SITE_HANDLE,
	SITE_NAME,
	type OgImage,
} from '../lib/seo';

interface SeoProps {
	/** Overrides the route-based title from lib/seo.ts. */
	title?: string;
	/** Overrides the route-based meta description. */
	description?: string;
	/** Overrides the route-based canonical path. */
	path?: string;
	/** Marks the page as non-indexable (defaults to the route config). */
	noindex?: boolean;
	/** Custom Open Graph / Twitter image (defaults to /og-image.jpg). */
	image?: OgImage;
	/** Theme-aware favicon chosen by Layout. */
	faviconPath?: string;
}

/**
 * Renders the complete <head> metadata for the current route:
 * title, description, canonical URL, Open Graph, Twitter Card,
 * robots directives, icons, web app manifest and JSON-LD structured data.
 *
 * Per-page values live in lib/seo.ts (PAGE_SEO) keyed by route, so pages
 * automatically get their own unique title/description on navigation.
 */
const Seo = ({ title, description, path, noindex, image, faviconPath }: SeoProps) => {
	const router = useRouter();
	const pathname = router.pathname || '/';

	const pageSeo = getPageSeo(path);
	const resolvedPath = path ?? (isKnownRoute(pathname) ? pathname : '/');
	const isNotFound = !path && (pathname === '/404' || pathname === '/_error');
	const resolvedTitle =
		title ?? (isNotFound ? '404 | Page Not Found — Omar Faruk Sarkar' : path ? pageSeo.title : getPageSeo(resolvedPath).title);
	const resolvedDescription =
		description ??
		(isNotFound
			? 'The page you are looking for could not be found. Head back to the Omar Faruk Sarkar portfolio homepage.'
			: path
				? pageSeo.description
				: getPageSeo(resolvedPath).description);
	// Unknown routes (e.g. the 404 page) fall back to home metadata but stay noindex.
	const resolvedNoindex = noindex ?? (!path && !isKnownRoute(pathname) ? true : !!getPageSeo(resolvedPath).noindex);
	const ogImage = image ?? DEFAULT_OG_IMAGE;

	const canonicalUrl = absoluteUrl(resolvedPath);
	const ogImageUrl = ogImage.url.startsWith('http') ? ogImage.url : absoluteUrl(ogImage.url);
	// Theme-aware favicon: key includes the href so React remounts the
	// <link> on theme change (browsers reliably refetch a fresh element).
	const icoHref = faviconPath ?? '/favicon.ico';
	const pngHref = icoHref.includes('white') ? '/favicon-white-32x32.png' : '/favicon-32x32.png';
	const jsonLd = buildJsonLdGraph(getPageSeo(resolvedPath));

	return (
		<Head>
			<title key="title">{resolvedTitle}</title>
			<meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
			<meta key="description" name="description" content={resolvedDescription} />
			<meta key="keywords" name="keywords" content={DEFAULT_KEYWORDS} />
			<meta key="author" name="author" content={SITE_NAME} />
			<meta key="creator" name="creator" content={SITE_NAME} />
			<meta key="publisher" name="publisher" content={SITE_NAME} />
			<meta key="robots" name="robots" content={resolvedNoindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
			<meta key="googlebot" name="googlebot" content={resolvedNoindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'} />
			<meta key="category" name="category" content="portfolio" />
			<meta key="rating" name="rating" content="general" />
			<meta key="contact" name="contact" content={SITE_EMAIL} />
			<meta key="theme-color-light" name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
			<meta key="theme-color-dark" name="theme-color" media="(prefers-color-scheme: dark)" content="#131424" />
			<meta key="color-scheme" name="color-scheme" content="light dark" />

			{/* canonical + language alternates */}
			<link key="canonical" rel="canonical" href={canonicalUrl} />
			<link key="alternate-en" rel="alternate" hrefLang="en" href={canonicalUrl} />
			<link key="alternate-x-default" rel="alternate" hrefLang="x-default" href={canonicalUrl} />

			{/* icons + PWA manifest (favicon stays theme-aware via Layout) */}
			<link key={`icon-ico-${icoHref}`} rel="icon" href={icoHref} />
			<link key={`icon-png-${pngHref}`} rel="icon" type="image/png" sizes="32x32" href={pngHref} />
			<link key="apple-touch-icon" rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
			<link key="manifest" rel="manifest" href="/manifest.webmanifest" />

			{/* Open Graph */}
			<meta key="og-type" property="og:type" content={getPageSeo(resolvedPath).type} />
			<meta key="og-site-name" property="og:site_name" content={SITE_NAME} />
			<meta key="og-locale" property="og:locale" content="en_US" />
			<meta key="og-url" property="og:url" content={canonicalUrl} />
			<meta key="og-title" property="og:title" content={resolvedTitle} />
			<meta key="og-description" property="og:description" content={resolvedDescription} />
			<meta key="og-image" property="og:image" content={ogImageUrl} />
			<meta key="og-image-width" property="og:image:width" content={String(ogImage.width)} />
			<meta key="og-image-height" property="og:image:height" content={String(ogImage.height)} />
			<meta key="og-image-alt" property="og:image:alt" content={ogImage.alt} />
			<meta key="og-image-type" property="og:image:type" content={ogImage.type} />

			{/* Twitter Card */}
			<meta key="twitter-card" name="twitter:card" content="summary_large_image" />
			<meta key="twitter-site" name="twitter:site" content={SITE_HANDLE} />
			<meta key="twitter-creator" name="twitter:creator" content={SITE_HANDLE} />
			<meta key="twitter-title" name="twitter:title" content={resolvedTitle} />
			<meta key="twitter-description" name="twitter:description" content={resolvedDescription} />
			<meta key="twitter-image" name="twitter:image" content={ogImageUrl} />
			<meta key="twitter-image-alt" name="twitter:image:alt" content={ogImage.alt} />

			{/* Structured data: Person + WebSite + WebPage (+ BreadcrumbList on sub-pages) */}
			<script
				key="json-ld"
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
			/>
		</Head>
	);
};

export default Seo;
