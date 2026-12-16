import { useCallback } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Engine } from '@tsparticles/engine';
import { useTheme } from 'next-themes';

const ParticlesContainer = () => {
	const { resolvedTheme } = useTheme();

	// Per-particle palette (darker shades for light theme so particles are visible on white background).
	// Each particle randomly takes one color from the palette.
	const particleColors =
		resolvedTheme === 'light'
			? ['#0284c7', '#6366f1', '#059669', '#d97706', '#e11d48', '#7c3aed']
			: ['#38bdf8', '#f87171', '#fbbf24', '#34d399', '#c084fc', '#fb923c'];

	// init (registers the slim bundle features with the particles engine)
	const particlesInit = useCallback(async (engine: Engine) => {
		await loadSlim(engine);
	}, []);

	return (
		<ParticlesProvider init={particlesInit}>
			<Particles
				className="w-full h-full absolute translate-z-0"
				id="tsparticles"
				options={{
				fullScreen: { enable: false },
				background: {
					color: {
						value: '',
					},
				},
				fpsLimit: 60,
				interactivity: {
					events: {
						onClick: {
							enable: false,
							mode: 'push',
						},
						onHover: {
							enable: true,
							mode: 'repulse',
						},
						resize: true,
					},
					modes: {
						push: {
							quantity: 90,
						},
						repulse: {
							distance: 200,
							duration: 0.4,
						},
					},
				},
				particles: {
					// v4 paint variants: each particle picks one paint entry by its id
					paint: particleColors.map((value) => ({ fill: { color: { value }, enable: true, opacity: 1 } })),
					links: {
						// "mid" mixes the colors of the two connected particles,
						// so every line gets its own unique color
						color: 'mid',
						distance: 150,
						enable: true,
						opacity: 0.65,
						width: 1,
					},
					collisions: {
						enable: true,
					},
					move: {
						direction: 'none',
						enable: true,
						outModes: {
							default: 'bounce',
						},
						random: false,
						speed: 1,
						straight: false,
					},
					number: {
						density: {
							enable: true,
						},
						value: 80,
					},
					opacity: {
						value: 0.5,
					},
					shape: {
						type: 'circle',
					},
					size: {
						value: {
							min: 1,
							max: 5,
						},
					},
				},
					detectRetina: true,
				}}
			/>
		</ParticlesProvider>
	);
};

export default ParticlesContainer;
