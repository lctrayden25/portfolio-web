import Link from "next/link";
import { AiOutlineArrowLeft } from "react-icons/ai";
import type { ReactNode } from "react";

const barClass =
	"sticky top-20 z-10 mb-8 flex w-full items-center justify-between gap-4 bg-[#07080d] py-3";

const backClass =
	"inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-100";

export default function BackButton({
	href,
	label = "Back",
	scroll = false,
	action,
}: {
	href: string;
	label?: string;
	scroll?: boolean;
	action?: ReactNode;
}) {
	return (
		<div className={barClass}>
			<Link href={href} scroll={scroll} className={backClass}>
				<AiOutlineArrowLeft size={16} aria-hidden />
				{label}
			</Link>
			{action ? <div className="shrink-0">{action}</div> : null}
		</div>
	);
}
