import Image from 'next/image';

const Bulb = () => {
	return (
		<div aria-hidden="true" className="absolute -left-36 bottom-0 rotate-12 mix-blend-multiply dark:mix-blend-color-dodge opacity-40 dark:opacity-100 animate-pulse duration-75 z-10 w-[200px] xl:w-[260px] select-none pointer-events-none">
			{/* Dark Theme Bulb (decorative) */}
			<Image src="/bulb.png" alt="" width={260} height={200} priority className="w-full h-full hidden dark:block" />
			{/* Light Theme Bulb (decorative) */}
			<Image src="/bulb-white.png" alt="" width={260} height={200} priority className="w-full h-full block dark:hidden" />
		</div>
	);
};

export default Bulb;
