import { motion, Variants } from 'framer-motion';

/**
 * Liquid page transition — layered circles expand from the clicked nav
 * icon (origin set via --click-x / --click-y in Nav) to cover the screen,
 * then shrink away to reveal the next page.
 */
const Transition = () => {
	const origin = 'var(--click-x, 50%) var(--click-y, 50%)';

	const makeVariants = (delayAnimate: number, delayExit: number): Variants => ({
		initial: {
			clipPath: `circle(200% at ${origin})`,
		},
		animate: {
			clipPath: `circle(0% at ${origin})`,
			transition: { delay: delayAnimate, duration: 0.7, ease: [0.76, 0, 0.24, 1] },
		},
		exit: {
			clipPath: [`circle(0% at ${origin})`, `circle(200% at ${origin})`],
			transition: { delay: delayExit, duration: 0.7, ease: [0.76, 0, 0.24, 1] },
		},
	});

	// z-index stays below header/nav (z-50) so the liquid navbar
	// indicator morph remains visible while the page liquid-wipes
	const layers = [
		{
			className: 'z-[40] bg-[#7dd3fc]/75 dark:bg-[#f87171]/75',
			variants: makeVariants(0, 0.3),
		},
		{
			className: 'z-[39] bg-[#bae6fd]/60 dark:bg-[#991b1b]/60',
			variants: makeVariants(0.15, 0.15),
		},
		{
			className: 'z-[38] bg-white dark:bg-[#131424]',
			variants: makeVariants(0.3, 0),
		},
	];

	return (
		<>
			{layers.map((layer) => (
				<motion.div key={layer.className} className={`fixed inset-0 h-screen w-screen ${layer.className}`} variants={layer.variants} initial="initial" animate="animate" exit="exit" aria-hidden={true} />
			))}
		</>
	);
};

export default Transition;
