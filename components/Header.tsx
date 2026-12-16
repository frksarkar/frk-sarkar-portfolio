import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useMounted } from '../lib/useMounted';
import { useTheme } from 'next-themes';

import Socials from '../components/Socials';
import ThemeToggle from '../components/ThemeToggle';

const Header = () => {
	const { resolvedTheme } = useTheme();
	const mounted = useMounted();
	const [scrolled, setScrolled] = useState(false);
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 8);
			const max = document.documentElement.scrollHeight - window.innerHeight;
			setProgress(max > 0 ? (y / max) * 100 : 0);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-5 xl:px-6">
			{/* scroll progress bar */}
			<div
				className="absolute left-0 top-0 h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-red-500 transition-[width] duration-150 ease-out"
				style={{ width: `${progress}%` }}
				aria-hidden="true"
			/>

			{/* floating glass pill */}
			<div
				className={`pointer-events-auto mx-auto mt-3 grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center rounded-full border px-4 backdrop-blur-xl transition-all duration-300 sm:mt-4 sm:px-5 ${
					scrolled
						? 'border-black/10 bg-white/80 py-2.5 shadow-lg shadow-black/5 dark:border-white/15 dark:bg-[#131424]/80 dark:shadow-black/20'
						: 'border-white/50 bg-white/50 py-3 shadow-md shadow-black/5 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/10'
				}`}
			>
				{/* logo */}
				<Link href="/" className="justify-self-start shrink-0 transition-transform duration-300 hover:scale-[1.04] active:scale-95">
					<div className="w-full max-w-[104px] sm:max-w-[150px] lg:max-w-[185px]">
						{mounted ? (
							<Image src={resolvedTheme === 'light' ? '/logo-white.svg' : '/logo.svg'} alt="Omar Faruk Sarkar — Full-Stack Engineer" width={220} height={48} priority className="w-full h-auto" />
						) : (
							<div className="aspect-[220/48] w-full" aria-hidden="true" /> // Placeholder matching logo bounds to prevent layout shift
						)}
					</div>
				</Link>

				{/* FRK logo seal — same artwork as the favicon, centered in the header */}
				<span
					className="hidden h-10 w-10 items-center justify-center justify-self-center overflow-hidden rounded-full shadow-md shadow-sky-500/20 ring-1 ring-black/10 dark:shadow-red-500/20 dark:ring-white/15 min-[360px]:flex sm:h-11 sm:w-11"
					aria-hidden="true"
				>
					<Image src={mounted && resolvedTheme === 'dark' ? '/frk-logo-red.png' : '/frk-logo.png'} alt="" width={88} height={88} className="h-full w-full object-contain" />
				</span>

				{/* right side: socials + theme toggle in a pill group */}
				<div className="flex items-center justify-self-end gap-1.5 rounded-full bg-black/[0.04] p-1.5 dark:bg-white/[0.06] sm:gap-2.5">
					<Socials />
					<div className="h-5 w-px bg-black/10 dark:bg-white/15" aria-hidden="true" />
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
};

export default Header;
