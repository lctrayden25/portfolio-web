import { cn } from "@/lib/frontend/helper";
import { useDarkMode } from "@/lib/frontend/hooks/useDarkMode";
import React, {
	ButtonHTMLAttributes,
	useEffect,
} from "react";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

const SwitchButton = ({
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
			<SwitchButton onClick={handleModeSwitch}>
				<MdDarkMode
					size={25}
					className={isDarkMode ? `text-yellow-500` : `text-black`}
				/>
				<MdLightMode
					size={25}
					className={isDarkMode ? `text-white` : `text-orange-500`}
				/>
			</SwitchButton>
		</div>
	);
};

export default DarkModeButton;
