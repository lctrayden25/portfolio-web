import Link from "next/link";
import { AiOutlineArrowLeft } from "react-icons/ai";

const backClass =
	"sticky top-20 z-10 mb-8 flex w-full items-center gap-2 bg-[#07080d] py-3 text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-100";

export default function BackButton({
	href,
	label = "Back",
	scroll = false,
}: {
	href: string;
	label?: string;
	scroll?: boolean;
}) {
	return (
		<Link href={href} scroll={scroll} className={backClass}>
			<AiOutlineArrowLeft size={16} aria-hidden />
			{label}
		</Link>
	);
}
