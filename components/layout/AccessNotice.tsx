import Link from "next/link";
import { AiOutlineLock } from "react-icons/ai";

const actionClass =
	"inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd]";

type AccessNoticeProps = {
	title: string;
	description: string;
	actionHref: string;
	actionLabel: string;
	noticeLabel?: string;
};

export default function AccessNotice({
	title,
	description,
	actionHref,
	actionLabel,
	noticeLabel = "Access required",
}: AccessNoticeProps) {
	return (
		<>
			<h2 className="py-4 text-zinc-100">{title}</h2>
			<div className="mt-4 max-w-xl border border-zinc-800 bg-[#0e1016] px-6 py-8">
				<div className="flex flex-col items-start gap-4">
					<span className="text-[#8b7cff]">
						<AiOutlineLock size={20} aria-hidden />
					</span>
					<div>
						<p className="text-sm uppercase tracking-[0.18em] text-zinc-300">
							{noticeLabel}
						</p>
						<p className="mt-3 leading-7 text-zinc-400">{description}</p>
					</div>
					<Link href={actionHref} className={`mt-2 ${actionClass}`}>
						{actionLabel}
					</Link>
				</div>
			</div>
		</>
	);
}
