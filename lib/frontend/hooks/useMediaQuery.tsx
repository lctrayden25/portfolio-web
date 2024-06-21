import { useEffect, useState } from "react";

export const useMediaQuery = (mediaQuery: string) => {
	const [matches, setMatches] = useState(window.matchMedia(mediaQuery).matches);

	useEffect(() => {
		window
			.matchMedia(mediaQuery)
			.addEventListener("change", (e) => setMatches(e.matches));
	}, [matches, mediaQuery]);

	return matches;
};