import { darkMode, lightMode } from "@/redux/theme/themeSlice";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useDarkMode = () => {
	const { theme } = useSelector((state: any) => state.theme);
	const dispatch = useDispatch();
	const isDarkMode = theme === "dark";

	const initialDarkMode = useCallback(() => {
		if (
			// !document.documentElement.classList.contains("dark") &&
			theme === "dark"
			// isDarkMode
		) {
			// localStorage.setItem("theme", "dark");
			dispatch(darkMode("dark"));
			document.documentElement.classList.add("dark");
		} else {
			// localStorage.setItem("theme", "light");
			dispatch(lightMode("light"));
			document.documentElement.classList.remove("dark");
		}
	}, [dispatch, theme]);

	const handleModeSwitch = useCallback(() => {
		isDarkMode ? dispatch(lightMode("light")) : dispatch(darkMode("dark"));
	}, [dispatch, isDarkMode]);

	return { isDarkMode, initialDarkMode, handleModeSwitch };
};
