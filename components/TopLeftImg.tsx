import Image from 'next/image';

const TopLeftImg = () => {
	return (
		<div aria-hidden="true" className="absolute left-0 top-0 mix-blend-multiply dark:mix-blend-color-dodge z-10 w-[200px] xl:w-[400px] opacity-20 dark:opacity-50 pointer-events-none select-none">
			{/* Dark Theme Image (decorative) */}
			<Image src="/top-left-img.png" alt="" width={400} height={400} priority className="hidden dark:block" />
			{/* Light Theme Image (decorative) */}
			<Image src="/top-left-img-white.png" alt="" width={400} height={400} priority className="block dark:hidden" />
		</div>
	);
};

export default TopLeftImg;
