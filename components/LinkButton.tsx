import Link, { LinkProps } from "next/link";
import React, { useMemo } from "react";

interface LinkButtonProps extends LinkProps {
	label: string;
	variant?: "warn" | "error" | "success";
	children?: React.ReactNode;
}

const LinkButton = ({
	label,
	variant = "success",
	children,
	...rest
}: LinkButtonProps) => {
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
		<Link
			className={`w-full whitespace-nowrap py-3 px-5 rounded-lg uppercase hover:opacity-95  text-white text-center ${buttonStyle.bg}`}
			{...rest}
		>
			{label}
		</Link>
	);
};

export default LinkButton;
