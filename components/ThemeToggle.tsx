import { useTheme } from 'next-themes';
import { useMounted } from '../lib/useMounted';
import { BsSun, BsMoon } from 'react-icons/bs';

const ThemeToggle = () => {
	const mounted = useMounted();
	const { theme, setTheme } = useTheme();

	if (!mounted) {
		return null;
	}

	return (
		<button
			onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
			className="rounded-full bg-sky-500/10 p-2 transition-all duration-500 hover:rotate-180 hover:bg-sky-500/20 dark:bg-red-500/20 dark:hover:bg-red-500/30"
			aria-label="Toggle Dark Mode"
		>
			{theme === 'dark' ? <BsSun className="text-xl text-yellow-400" /> : <BsMoon className="text-xl text-gray-800" />}
		</button>
	);
};

export default ThemeToggle;
