import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

// icons
import { HiHome, HiUser, HiViewColumns, HiRectangleGroup, HiUserPlus } from 'react-icons/hi2';

// nav data
export const navData = [
	{ name: 'home', path: '/', Icon: HiHome },
	{ name: 'about', path: '/about', Icon: HiUser },
	{ name: 'services', path: '/services', Icon: HiRectangleGroup },
	{ name: 'work', path: '/work', Icon: HiViewColumns },
	//   {
	//     name: "testimonials",
	//     path: "/testimonials",
	//     Icon: HiChatBubbleBottomCenterText,
	//   },
	{
		name: 'Hire Me',
		path: '/contact',
		Icon: HiUserPlus,
	},
];

const Nav = () => {
	const pathname = usePathname();

	const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		// Calculate the center position of the clicked nav item so the
		// liquid page transition can expand from exactly that point
		const rect = e.currentTarget.getBoundingClientRect();
		const xPercent = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
		const yPercent = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
		document.documentElement.style.setProperty('--click-x', `${xPercent}%`);
		document.documentElement.style.setProperty('--click-y', `${yPercent}%`);
	};

	return (
		<nav className="fixed bottom-0 z-50 flex w-full flex-col items-center px-3 pb-3 sm:px-5 sm:pb-4 xl:top-0 xl:right-[2%] xl:h-screen xl:w-16 xl:max-w-md xl:justify-center xl:px-0 xl:pb-0">
			{/* glass pill — floating bottom bar on mobile, vertical rail on desktop */}
			<div className="flex w-full max-w-md items-center justify-between rounded-full border border-black/5 bg-white/60 p-2 shadow-md shadow-black/5 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/10 xl:w-auto xl:max-w-none xl:flex-col xl:justify-center xl:gap-1.5">
				{navData.map((link, i) => (
					<Link
						key={i}
						href={link.path}
						aria-label={link.name}
						aria-current={link.path === pathname ? 'page' : undefined}
						onClick={handleNavClick}
						className={`group relative flex h-11 w-11 items-center justify-center rounded-full text-[22px] transition-all duration-300 hover:scale-110 active:scale-95 xl:h-10 xl:w-10 xl:text-xl ${
							link.path === pathname
								? 'text-white'
								: 'text-slate-600 hover:bg-sky-500/10 hover:text-sky-600 dark:text-gray-300 dark:hover:bg-red-500/15 dark:hover:text-red-400'
						}`}
					>
						{/* liquid active indicator — morphs between icons on navigation */}
						{link.path === pathname && (
							<motion.span
								layoutId="nav-liquid-indicator"
								initial={false}
								className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 shadow-lg shadow-sky-500/30 dark:from-red-500 dark:to-orange-500 dark:shadow-red-500/30"
								transition={{ type: 'spring', stiffness: 380, damping: 30 }}
								aria-hidden
							/>
						)}
						{/* tooltip (desktop rail only) */}
						<span
							role="tooltip"
							className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 items-center whitespace-nowrap rounded-full bg-slate-800/95 px-3 py-1.5 text-xs font-medium capitalize text-white opacity-0 shadow-lg backdrop-blur transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:bg-white/95 dark:text-primary xl:flex"
						>
							{link.name}
						</span>

						<span className="relative z-10">
							<link.Icon aria-hidden />
						</span>
					</Link>
				))}
			</div>
		</nav>
	);
};

export default Nav;
