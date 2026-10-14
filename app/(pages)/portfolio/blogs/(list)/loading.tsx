import HomeLink from "@/components/layout/HomeLink";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

export default function Loading() {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<header className="sticky top-0 z-20 border-b border-zinc-800 bg-[#07080d]">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
					<HomeLink href="/portfolio" />
					<div className="hidden items-center gap-8 md:flex">
						<div className={`${shimmer} h-3 w-16 bg-zinc-900`} />
						<div className={`${shimmer} h-3 w-12 bg-zinc-900`} />
					</div>
				</div>
				<div className={`${shimmer} h-0.5 w-full bg-zinc-900`} />
			</header>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<div className={`${shimmer} h-4 w-20 bg-zinc-900`} />
					<p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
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
		</div>
	);
}
