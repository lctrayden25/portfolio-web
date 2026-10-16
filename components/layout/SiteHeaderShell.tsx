import type { ReactNode } from "react";

export const siteHeaderClass =
	"sticky top-0 z-20 border-b border-zinc-800 bg-[#07080d]";

export default function SiteHeaderShell({
	children,
	below,
}: {
	children: ReactNode;
	below?: ReactNode;
}) {
	return (
		<header className={siteHeaderClass}>
			<div className="px-5">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between">
					{children}
				</div>
			</div>
			{below}
		</header>
	);
}
