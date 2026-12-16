import { Sora } from 'next/font/google';

import Header from '../components/Header';
import Nav from '../components/Nav';
import Seo from '../components/Seo';
import TopLeftImg from '../components/TopLeftImg';

// setup font
const sora = Sora({
	subsets: ['latin'],
	variable: '--font-sora',
	weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
	display: 'swap',
});

import { useTheme } from 'next-themes';
import { useMounted } from '../lib/useMounted';

interface LayoutProps {
	children: React.ReactNode;
	/** Optional per-page overrides — normally resolved per-route in lib/seo.ts. */
	title?: string;
	description?: string;
}

const Layout = ({ children, title, description }: LayoutProps) => {
	const { resolvedTheme } = useTheme();
	const mounted = useMounted();

	// Determine the correct favicon based on the theme
	const faviconPath = mounted && resolvedTheme === 'light' ? '/favicon-white.ico' : '/favicon.ico';

	return (
		<div className={`page bg-lightPrimary dark:bg-site text-slate-800 dark:text-white bg-cover bg-no-repeat ${sora.variable} font-sora relative`}>
			{/* metadata: title/description follow the current route (see lib/seo.ts) */}
			<Seo title={title} description={description} faviconPath={faviconPath} />

			<TopLeftImg />
			<Nav />
			<Header />

			{/* main content */}
			<main className="flex flex-1 flex-col w-full pb-20 xl:pb-0">{children}</main>
		</div>
	);
};

export default Layout;
