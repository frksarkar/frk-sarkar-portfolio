/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	// Serve AVIF/WebP through next/image for better Core Web Vitals (SEO ranking factor).
	images: {
		formats: ['image/avif', 'image/webp'],
	},
};

module.exports = nextConfig;
