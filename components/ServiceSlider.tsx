import { ArrowUpRight, Bot, Building2, Cloud, Layout, Rocket, Server } from 'lucide-react';
import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

const serviceData = [
	{
		Icon: Bot,
		title: 'AI Automation',
		description: 'AI chatbots, smart workflows, and integrations that cut manual work and speed up operations.',
	},
	{
		Icon: Cloud,
		title: 'Cloud Solutions',
		description: 'Cloud deployment and scaling — secure, fast, and reliable infrastructure for your applications.',
	},
	{
		Icon: Building2,
		title: 'Enterprise Applications',
		description: 'Enterprise-grade apps with secure auth, role-based dashboards, and scalable architecture.',
	},
	{
		Icon: Layout,
		title: 'Frontend Development',
		description: 'Responsive, pixel-perfect interfaces built with React, Next.js, TypeScript and Tailwind CSS.',
	},
	{
		Icon: Server,
		title: 'Backend & APIs',
		description: 'Secure REST APIs and backend systems with Node.js, Express, MongoDB and PostgreSQL.',
	},
	{
		Icon: Rocket,
		title: 'Full-Stack Delivery',
		description: 'End-to-end web deployment from concept to production-ready scalable architecture.',
	},
];

const ServiceSlider = () => {
	return (
		<Swiper
			breakpoints={{
				320: {
					slidesPerView: 1,
					spaceBetween: 15,
				},
				640: {
					slidesPerView: 2,
					spaceBetween: 15,
				},
				1024: {
					slidesPerView: 3,
					spaceBetween: 20,
				},
			}}
			pagination={{
				clickable: true,
				dynamicBullets: true,
			}}
			modules={[FreeMode, Pagination]}
			freeMode
			className="h-[340px] sm:h-[400px]"
		>
			{serviceData.map((item, i) => (
				<SwiperSlide key={i} className="pt-4 pb-12">
					<div className="relative h-full overflow-hidden rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur transition-all duration-300 group flex flex-col gap-y-4 hover:-translate-y-2 hover:border-sky-500/30 hover:shadow-[0_16px_40px_rgba(14,165,233,0.18)] dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-red-500/30 dark:hover:shadow-[0_16px_40px_rgba(239,68,68,0.18)] sm:p-8">
						{/* Ambient Hover Glow */}
						<div className="absolute -inset-full bg-gradient-to-tr from-transparent via-slate-200/50 dark:via-white/5 to-transparent group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />

						{/* ghost number */}
						<span className="pointer-events-none absolute bottom-3 right-5 select-none text-6xl font-extrabold leading-none text-black/[0.04] dark:text-white/[0.05]" aria-hidden>
							{String(i + 1).padStart(2, '0')}
						</span>

						{/* Top section: Icon and Arrow */}
						<div className="flex justify-between items-start mb-2">
							<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500/15 to-blue-500/15 text-sky-600 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110 dark:from-red-500/15 dark:to-orange-500/15 dark:text-red-400">
								<item.Icon className="h-7 w-7" strokeWidth={1.5} />
							</div>

							<div className="w-10 h-10 rounded-full bg-slate-200/50 dark:bg-white/5 flex items-center justify-center -translate-y-2 translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 group-hover:bg-sky-500/20 dark:group-hover:bg-red-500/20">
								<ArrowUpRight className="w-5 h-5 text-sky-400 dark:text-red-400 group-hover:rotate-45 transition-transform duration-300" />
							</div>
						</div>

						{/* Bottom section: Title & Description */}
						<div className="flex flex-col mt-auto">
							<h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-sky-600 dark:group-hover:text-red-300 transition-colors duration-300">
								{item.title}
							</h3>
							<p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400 group-hover:text-slate-800 dark:group-hover:text-gray-300 transition-colors duration-300">
								{item.description}
							</p>
						</div>

						{/* Animated bottom border */}
						<div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-sky-400 to-blue-500 dark:from-red-500 dark:to-orange-500 group-hover:w-full transition-all duration-500" />
					</div>
				</SwiperSlide>
			))}
		</Swiper>
	);
};

export default ServiceSlider;
