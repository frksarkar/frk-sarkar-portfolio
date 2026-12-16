import { Head, Html, Main, NextScript } from 'next/document';

/**
 * Custom Document — sets the page language (SEO + accessibility/screen
 * readers) and a sensible default body background so there is no flash of
 * unstyled content. Per-page metadata lives in components/Seo.tsx.
 */
export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<meta name="mobile-web-app-capable" content="yes" />
				<meta name="apple-mobile-web-app-capable" content="yes" />
				<meta name="apple-mobile-web-app-status-bar-style" content="default" />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
