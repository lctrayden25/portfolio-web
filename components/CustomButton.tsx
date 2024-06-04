import React, { useMemo } from "react";

type CustomButtonProps = React.ComponentProps<"button"> & {
	label: string;
	icon?: React.ReactNode;
	variant?: "warn" | "error" | "success";
};

const CustomButton = (buttonProps: CustomButtonProps) => {
	const { label, icon, variant, ...props } = buttonProps;

	const buttonStyle = useMemo(() => {
		switch (variant) {
			case "error":
				return { bg: "bg-gradient-to-r from-[#f90000] to-[#dd7575]" };
			// case "success":
			// 	return { bg: "bg-gradient-to-r from-[#5651e5] to-[#709dff]" };
			default:
				return { bg: "bg-gradient-to-r from-[#5651e5] to-[#709dff]" };
		}
	}, [variant]);

	return (
		<button
			className={`dark:shadow-sm flex items-center gap-2 justify-center w-full whitespace-nowrap py-3 px-5 rounded-lg uppercase hover:opacity-95 text-white text-center ${buttonStyle.bg}`}
			{...props}
		>
			{icon && icon}
			{label}
		</button>
	);
};

export default CustomButton;
