import { cn } from "@/lib/frontend";
import { useDarkMode } from "@/lib/frontend/hook";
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
	const { isDarkMode, initialDarkMode, handleModeSwitch } = useDarkMode();

	useEffect(() => {
		initialDarkMode();
	}, [initialDarkMode]);

	return (
		<div>
			<SwichButton onClick={handleModeSwitch}>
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
