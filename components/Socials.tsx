import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { RiArrowDownSLine, RiFacebookLine, RiGithubLine, RiLinkedinLine, RiShareLine, RiTwitterXLine } from 'react-icons/ri';

export const socialData = [
	{
		name: 'Facebook',
		label: 'Facebook',
		link: 'https://www.facebook.com/frksarkar',
		Icon: RiFacebookLine,
	},
	{
		name: 'Linkedin',
		label: 'LinkedIn',
		link: 'https://www.linkedin.com/in/frk-sarkar/',
		Icon: RiLinkedinLine,
	},
	{
		name: 'x',
		label: 'X (Twitter)',
		link: 'https://x.com/frk_sarkar',
		Icon: RiTwitterXLine,
	},
	{
		name: 'Github',
		label: 'GitHub',
		link: 'https://github.com/frksarkar',
		Icon: RiGithubLine,
	},
];

/**
 * Social links dropdown — opens on hover (and on focus/tap for
 * touch & keyboard users) showing all profiles in a glass panel.
 */
const Socials = () => {
	return (
		<div className="group relative">
			{/* trigger */}
			<button
				type="button"
				aria-label="Social media links"
				aria-haspopup="true"
				className="flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-300 hover:bg-sky-500/20 dark:bg-red-500/20 dark:text-white dark:hover:bg-red-500/30 sm:gap-2"
			>
				<RiShareLine className="text-base" aria-hidden />
				<span className="hidden sm:inline">Socials</span>
				<RiArrowDownSLine className="text-base transition-transform duration-300 group-hover:rotate-180" aria-hidden />
			</button>

			{/* dropdown panel (bridge padding keeps hover alive while moving the mouse down) */}
			<div className="invisible absolute right-0 top-full z-50 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
				<div className="w-52 rounded-2xl border border-black/10 bg-white/95 p-2 shadow-xl shadow-black/10 backdrop-blur-xl dark:border-white/15 dark:bg-[#131424]/95 dark:shadow-black/40">
					{socialData.map((social) => (
						<Link
							key={social.name}
							href={social.link}
							target="_blank"
							rel="noreferrer noopener"
							title={social.label}
							className="group/item flex items-center gap-3 rounded-xl px-3 py-2.5 text-slate-700 transition-all duration-200 hover:bg-black/[0.05] hover:text-accent dark:text-gray-200 dark:hover:bg-white/[0.08]"
						>
							<span
								className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base ${
									social.name === 'Github' ? 'bg-accent text-white' : 'bg-black/[0.05] dark:bg-white/10'
								}`}
							>
								<social.Icon aria-hidden />
							</span>
							<span className="text-sm font-medium">{social.label}</span>
							<ArrowUpRight className="ml-auto text-base opacity-0 transition-opacity duration-200 group-hover/item:opacity-100" aria-hidden />
						</Link>
					))}
				</div>
			</div>
		</div>
	);
};

export default Socials;
