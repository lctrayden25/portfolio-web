import Link from "next/link";
import { AiOutlineHome } from "react-icons/ai";
import type { MouseEvent } from "react";

const HomeLink = ({
	href = "/portfolio#about",
	onClick,
}: {
	href?: string;
	onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) => {
	return (
		<Link
			href={href}
			aria-label="Home"
			onClick={onClick}
			className="text-zinc-100 transition-colors duration-300 hover:text-[#8b7cff]"
		>
			<AiOutlineHome size={22} />
		</Link>
	);
};

export default HomeLink;
