import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

export default function Loading() {
	return (
		<main className={sitePageMainClass}>
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Writing
				</p>
				<div className="flex items-center justify-between gap-6 py-4">
					<div className={`${shimmer} h-10 w-28 bg-zinc-900`} />
				</div>
				<ul className="mt-8 divide-y divide-zinc-800">
					{[0, 1, 2, 3].map((item) => (
						<li key={item} className="py-8">
							<div className={`${shimmer} h-3 w-24 bg-zinc-900`} />
							<div className={`${shimmer} mt-4 h-8 w-3/4 max-w-xl bg-zinc-900`} />
							<div className={`${shimmer} mt-4 h-4 w-full max-w-xl bg-zinc-900`} />
							<div className={`${shimmer} mt-2 h-4 w-5/6 max-w-xl bg-zinc-900`} />
							<div className={`${shimmer} mt-5 h-3 w-40 bg-zinc-900`} />
						</li>
					))}
				</ul>
			</div>
		</main>
	);
}
