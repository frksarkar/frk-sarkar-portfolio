import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';

import Bulb from '../../components/Bulb';
import Circles from '../../components/Circles';
import dynamic from 'next/dynamic';

const ServiceSlider = dynamic(() => import('../../components/ServiceSlider'), { ssr: false });
import { fadeIn } from '../../variants';

export const serviceData = [];

const Services = () => {
	return (
		<div className="min-h-screen xl:h-screen bg-lightPrimary dark:bg-primary/30 py-28 xl:py-36 flex items-center transition-colors duration-300 relative overflow-x-clip xl:overflow-hidden">
			<Circles />

			{/* Ambient background glow */}
			<div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-sky-500/10 dark:bg-red-500/10 rounded-full blur-[120px] pointer-events-none" />
			<div className="absolute bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-blue-500/10 dark:bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

			<div className="container mx-auto relative z-10">
				<div className="flex flex-col xl:flex-row gap-x-12 items-center">
					{/* text */}
					<div className="text-center flex xl:w-[35vw] flex-col lg:text-left mb-8 xl:mb-0 xl:pr-8">
						<motion.div
							variants={fadeIn('right', 0.2)}
							initial="hidden"
							animate="show"
							exit="hidden"
							className="mb-6 inline-flex items-center justify-center gap-2.5 self-center rounded-full border border-black/10 bg-white/60 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur dark:border-white/15 dark:bg-white/5 lg:self-start"
						>
							<span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white dark:from-red-500 dark:to-orange-500">
								<Layers className="h-4 w-4" aria-hidden />
							</span>
							<span className="text-sm font-medium tracking-wide text-slate-600 dark:text-gray-200">What I Do</span>
						</motion.div>

						<motion.h1
							variants={fadeIn('right', 0.3)}
							initial="hidden"
							animate="show"
							exit="hidden"
							className="text-[40px] leading-tight md:text-[54px] md:leading-[1.2] font-bold text-slate-900 dark:text-white mb-6 xl:mt-8"
						>
							My <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-400 dark:to-orange-500">Services</span>.
						</motion.h1>

						<motion.p
							variants={fadeIn('right', 0.4)}
							initial="hidden"
							animate="show"
							exit="hidden"
							className="text-slate-600 dark:text-gray-300/80 leading-relaxed font-light text-lg max-w-[450px] mx-auto lg:mx-0"
						>
							I help businesses and startups build fast, responsive, and scalable web applications — from AI automation and cloud solutions to enterprise-grade frontend &amp; backend systems.
						</motion.p>

						<motion.div variants={fadeIn('right', 0.5)} initial="hidden" animate="show" exit="hidden" className="mt-8 flex justify-center lg:justify-start">
							<Link
								href="/contact"
								className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/40 dark:from-red-500 dark:to-orange-500 dark:shadow-red-500/30 dark:hover:shadow-red-500/40"
							>
								Start a Project
								<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
							</Link>
						</motion.div>
					</div>

					{/* slider with glass container */}
					<motion.div variants={fadeIn('left', 0.6)} initial="hidden" animate="show" exit="hidden" className="w-full xl:max-w-[65%] relative">
						<div className="absolute -inset-4 bg-gradient-to-tr from-sky-500/10 to-blue-600/10 dark:from-red-500/10 dark:to-orange-600/10 blur-xl rounded-[40px] z-0 pointer-events-none" />
						<div className="relative z-10 rounded-[2rem] border border-black/5 bg-white/60 p-4 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#131424]/40 dark:shadow-black/10 sm:p-6">
							<ServiceSlider />
						</div>
					</motion.div>
				</div>
			</div>

			<Bulb />
		</div>
	);
};

export default Services;
