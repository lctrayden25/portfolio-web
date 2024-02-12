import { cn } from "@/lib/frontend";
import { darkMode, lightMode } from "@/redux/theme/themeSlice";
import React, {
	ButtonHTMLAttributes,
	forwardRef,
	useCallback,
	useEffect,
	useState,
} from "react";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";

const SwichButton = ({
	children,
	className,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => {
	return (
		<button
			className={cn(
				"bg-gradient-to-t from-transparent to-transparent shadow-none px-1 flex items-center gap-2",
				className
			)}
			{...props}
		>
			{children}
		</button>
	);
};

const DarkModeButton = () => {
	const dispatch = useDispatch();
	const { theme } = useSelector((state: any) => state.theme);
	const isDarkMode = theme === "dark";

	const onSwitch = () => {
		theme === "dark"
			? dispatch(lightMode("light"))
			: dispatch(darkMode("dark"));
	};

	const initalDarkMode = useCallback(() => {
		if (
			(!localStorage.getItem("theme") &&
				!document.documentElement.classList.contains("dark")) ||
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

	useEffect(() => {
		initalDarkMode();
	}, [initalDarkMode]);

	return (
		<div>
			<SwichButton onClick={onSwitch}>
				<MdDarkMode
					size={25}
					className={isDarkMode ? `text-yellow-500` : `text-black`}
				/>
				<MdLightMode
					size={25}
					className={isDarkMode ? `text-white` : `text-orange-500`}
				/>
			</SwichButton>
		</div>
	);
};

export default DarkModeButton;
