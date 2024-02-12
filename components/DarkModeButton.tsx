import { cn } from "@/lib/frontend";
import React, {
	ButtonHTMLAttributes,
	forwardRef,
	useCallback,
	useEffect,
	useState,
} from "react";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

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
	const [isDarkMode, setIsDarkMode] = useState<boolean>(
		window.matchMedia("(prefers-color-scheme: dark)").matches
	);

	const onClick = () => {
		setIsDarkMode(!isDarkMode);
	};

	const initalDarkMode = useCallback(() => {
		if (
			(!localStorage.getItem("theme") &&
				!document.documentElement.classList.contains("dark")) ||
			!isDarkMode
		) {
			localStorage.setItem("theme", "dark");
			document.documentElement.classList.add("dark");
		} else {
			localStorage.setItem("theme", "light");
			document.documentElement.classList.remove("dark");
		}
	}, [isDarkMode]);

	useEffect(() => {
		initalDarkMode();
	}, [initalDarkMode]);

	return (
		<div>
			<SwichButton onClick={onClick}>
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
