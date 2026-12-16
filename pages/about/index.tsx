import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import CountUp from 'react-countup';
import { BiCodeAlt } from 'react-icons/bi';
import { AiOutlineBug } from 'react-icons/ai';
import { BadgeCheck, Briefcase, Code2, TerminalSquare, Trophy } from 'lucide-react';
import {
	SiCss,
	SiDocker,
	SiExpress,
	SiFirebase,
	SiGit,
	SiGithub,
	SiHtml5,
	SiJavascript,
	SiMongodb,
	SiNextdotjs,
	SiNodedotjs,
	SiPython,
	SiReact,
	SiSocketdotio,
	SiTailwindcss,
	SiTypescript,
} from 'react-icons/si';

import Avatar from '../../components/Avatar';
import Circles from '../../components/Circles';
import { useMounted } from '../../lib/useMounted';
import { fadeIn } from '../../variants';

// data
export const aboutData = [
	{
		title: 'skills',
		icon: Code2,
		info: [
			{
				title: 'Languages',
				icons: [SiJavascript, SiTypescript, SiPython],
			},
			{
				title: 'Frontend Engineering',
				icons: [SiHtml5, SiCss, SiTailwindcss, SiReact, SiNextdotjs],
			},
			{
				title: 'Backend Engineering',
				icons: [SiNodedotjs, SiExpress, SiMongodb],
			},
			{
				title: 'Tools & Platforms',
				icons: [SiGit, SiGithub, SiDocker, SiFirebase, SiSocketdotio],
			},
			{
				title: 'Other Skills',
				icons: [BiCodeAlt, AiOutlineBug],
			},
		],
	},
	{
		title: 'Achievements',
		icon: Trophy,
		info: [{ title: 'Completed multiple real-world projects' }, { title: 'Built full-stack applications independently' }, { title: 'Contributed to open-source projects' }],
	},
	{
		title: 'Experience',
		icon: Briefcase,
		info: [
			{ title: 'Personal & open-source projects' },
			{ title: 'Practice-based development using real-world scenarios' },
			{ title: 'Collaborative learning through GitHub' },
		],
	},
	{
		title: 'Credentials',
		icon: BadgeCheck,
		info: [{ title: 'Full-Stack Engineer' }, { title: 'Strong foundation in React & Next.js' }, { title: 'Comfortable with REST APIs & Git workflow' }],
	},
];

const About = () => {
	const [index, setIndex] = useState(0);
	const { resolvedTheme } = useTheme();
	const mounted = useMounted();
	// Match the homepage: suit photo in light mode, casual photo in dark mode
	const mobileAvatarSrc = mounted && resolvedTheme === 'light' ? '/avatar-white.png' : '/avatar.png';
	const ActiveTabIcon = aboutData[index].icon;

	return (
		<div className="min-h-screen bg-lightPrimary dark:bg-primary/30 py-32 flex items-center transition-colors duration-300 relative overflow-x-clip">
			<Circles />

			{/* Ambient background glow */}
			<div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-sky-500/10 dark:bg-red-500/10 rounded-full blur-[120px] pointer-events-none" />
			<div className="absolute bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-blue-500/10 dark:bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

			{/* avatar img */}
			<motion.div
				variants={fadeIn('right', 0.2)}
				initial="hidden"
				animate="show"
				exit="hidden"
				className="hidden xl:flex absolute bottom-0 -left-[370px] z-10 w-full h-full max-w-[737px] max-h-[678px]"
			>
				<Avatar />
			</motion.div>

			<div className="container mx-auto relative z-20 flex flex-col items-center xl:flex-row gap-x-12 mt-12 xl:mt-0">
				{/* text column */}
				<div className="flex-1 flex flex-col justify-center text-center xl:text-left mb-12 xl:mb-0">
					{/* avatar (mobile & tablet) */}
					<motion.div variants={fadeIn('up', 0.2)} initial="hidden" animate="show" exit="hidden" className="mb-8 flex justify-center xl:hidden">
						<div className="relative">
							<div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-sky-400/40 to-blue-500/40 blur-lg dark:from-red-400/40 dark:to-orange-500/40" aria-hidden />
							<div className="relative rounded-full bg-gradient-to-tr from-sky-400 via-blue-500 to-sky-400 p-[3px] dark:from-red-400 dark:via-orange-500 dark:to-red-400">
								<Image src={mobileAvatarSrc} alt="Omar Faruk Sarkar, Full-Stack Engineer" width={320} height={320} priority className="h-36 w-36 rounded-full object-cover object-top sm:h-44 sm:w-44" />
							</div>
						</div>
					</motion.div>

					<motion.div
						variants={fadeIn('right', 0.2)}
						initial="hidden"
						animate="show"
						exit="hidden"
						className="mb-6 inline-flex items-center justify-center gap-2.5 self-center rounded-full border border-black/10 bg-white/60 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur dark:border-white/15 dark:bg-white/5 xl:self-start"
					>
						<span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white dark:from-red-500 dark:to-orange-500">
							<TerminalSquare className="h-4 w-4" aria-hidden />
						</span>
						<span className="text-sm font-medium tracking-wide text-slate-600 dark:text-gray-200">About Me</span>
					</motion.div>

					<motion.h1
						variants={fadeIn('right', 0.3)}
						initial="hidden"
						animate="show"
						exit="hidden"
						className="text-[40px] leading-tight md:text-[54px] md:leading-[1.2] font-bold text-slate-900 dark:text-white mb-6"
					>
						Captivating <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-400 dark:to-orange-500">stories</span>{' '}
						birth magnificent designs.
					</motion.h1>

					<motion.p
						variants={fadeIn('right', 0.4)}
						initial="hidden"
						animate="show"
						className="text-slate-600 dark:text-gray-300/80 leading-relaxed font-light text-lg max-w-[500px] mx-auto xl:mx-0 mb-8 px-2 xl:px-0"
					>
						I’m Omar Faruk Sarkar, a passionate Full-Stack Engineer focused on building responsive, scalable, and user-friendly web applications using modern technologies. I enjoy
						solving real-world problems and continuously improving my skills through hands-on projects.
					</motion.p>

					{/* counters glass card */}
					<motion.div
						variants={fadeIn('right', 0.6)}
						initial="hidden"
						animate="show"
						className="hidden md:flex bg-white/5 dark:bg-[#131424]/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 dark:border-white/5 shadow-xl md:max-w-xl xl:max-w-none mx-auto xl:mx-0"
					>
						<div className="flex flex-1 xl:gap-x-8">
							{/* projects */}
							<div className="relative flex-1 group">
								<div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-400 dark:to-orange-500 mb-2 drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
									<CountUp start={0} end={15} duration={5} />+
								</div>
								<div className="text-xs uppercase tracking-[1px] leading-[1.4] text-slate-500 dark:text-gray-400 font-medium">Projects Built</div>
								<div className="absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-gray-600/30" />
							</div>

							{/* clients */}
							<div className="relative flex-1 group">
								<div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-400 dark:to-orange-500 mb-2 drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
									<CountUp start={0} end={8} duration={5} />+
								</div>
								<div className="text-xs uppercase tracking-[1px] leading-[1.4] text-slate-500 dark:text-gray-400 font-medium">Tech Used</div>
								<div className="absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-gray-600/30" />
							</div>

							{/* experience */}
							<div className="relative flex-1 group">
								<div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-400 dark:to-orange-500 mb-2 drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
									<CountUp start={0} end={1} duration={5} />+
								</div>
								<div className="text-xs uppercase tracking-[1px] leading-[1.4] text-slate-500 dark:text-gray-400 font-medium">Years Exp.</div>
								<div className="absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-gray-600/30 xl:hidden" />
							</div>

							{/* mindset */}
							<div className="relative flex-1 group hidden xl:block">
								<div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-400 dark:to-orange-500 mb-2 drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
									∞
								</div>
								<div className="text-xs uppercase tracking-[1px] leading-[1.4] text-slate-500 dark:text-gray-400 font-medium">Learning</div>
							</div>
						</div>
					</motion.div>
				</div>

				{/* info column glass card */}
				<motion.div variants={fadeIn('left', 0.4)} initial="hidden" animate="show" exit="hidden" className="flex flex-col w-full xl:max-w-[48%] h-auto min-h-[480px]">
					{/* Tabs */}
					<div className="mb-8 flex justify-center xl:justify-start">
						<div className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-black/10 bg-white/60 p-1.5 shadow-lg shadow-black/5 backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
							{aboutData.map((item, itemI) => (
								<button
									key={itemI}
									onClick={() => setIndex(itemI)}
									aria-pressed={index === itemI}
									className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium capitalize transition-all duration-300 ${
										index === itemI
											? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/30 dark:from-red-500 dark:to-orange-500 dark:shadow-red-500/30'
											: 'text-slate-600 hover:bg-black/5 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white'
									}`}
								>
									<item.icon className="h-4 w-4" aria-hidden />
									{item.title}
								</button>
							))}
						</div>
					</div>

					{/* Tab Content inside Frosted Glass Pane */}
					<div className="relative p-6 sm:p-8 bg-white/5 dark:bg-[#131424]/40 backdrop-blur-md rounded-3xl border border-white/10 dark:border-white/5 shadow-2xl flex-1">
						<div className="absolute top-0 right-0 p-4 opacity-10">
							<ActiveTabIcon className="h-24 w-24 text-sky-400 dark:text-red-400" aria-hidden />
						</div>

						<AnimatePresence mode="wait">
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								transition={{ duration: 0.2 }}
								className="flex flex-col gap-y-4 xl:gap-y-6 relative z-10"
							>
								{aboutData[index].info.map((item, itemI) => (
									<div
										key={itemI}
										className="group relative flex flex-col md:flex-row gap-y-2 md:gap-y-0 justify-between items-start md:items-center text-slate-700 dark:text-white/80 p-4 rounded-xl hover:translate-x-1 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-black/10 dark:hover:border-white/10 transition-all duration-300"
									>
										{/* title & description */}
										<div className="font-semibold text-slate-800 dark:text-gray-200 group-hover:text-sky-600 dark:group-hover:text-white transition-colors flex items-center gap-3">
											<span className="w-2 h-2 rounded-full bg-sky-500 dark:bg-red-500 group-hover:scale-150 transition-transform" />
											{item.title}
										</div>

										<div className="flex flex-wrap gap-2.5 items-center">
											{/* icons */}
											{item.icons?.map((Icon, iconI) => (
												<span
													key={iconI}
													className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/[0.04] text-xl text-gray-500 transition-all duration-300 group-hover:bg-sky-500/10 group-hover:text-sky-500 dark:bg-white/[0.06] dark:text-gray-300 dark:group-hover:bg-red-500/15 dark:group-hover:text-red-400"
												>
													<Icon aria-hidden />
												</span>
											))}
										</div>
									</div>
								))}
							</motion.div>
						</AnimatePresence>
					</div>
				</motion.div>
			</div>
		</div>
	);
};

export default About;
