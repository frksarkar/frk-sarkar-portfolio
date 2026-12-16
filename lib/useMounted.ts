import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Returns false during SSR/hydration and true afterwards on the client.
 * Used to avoid hydration mismatches with theme-dependent rendering
 * (replaces the old useState + useEffect "mounted" pattern).
 */
export function useMounted(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => true,
		() => false
	);
}
