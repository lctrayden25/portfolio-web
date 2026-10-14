import HomeLink from "@/components/layout/HomeLink";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

export default function Loading() {
	return (
		<div className="dark flex min-h-screen flex-col bg-[#07080d] text-zinc-100">
			<header className="sticky top-0 z-20 border-b border-zinc-800 bg-[#07080d]">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
					<HomeLink href="/portfolio" />
					<div className="hidden items-center gap-8 md:flex">
						<div className={`${shimmer} h-3 w-14 bg-zinc-900`} />
						<div className={`${shimmer} h-3 w-14 bg-zinc-900`} />
						<div className={`${shimmer} h-3 w-16 bg-zinc-900`} />
						<div className={`${shimmer} h-3 w-12 bg-zinc-900`} />
					</div>
				</div>
				<div className={`${shimmer} h-0.5 w-full bg-zinc-900`} />
			</header>

			<main className="flex-1">
				<section className="px-5 pb-16 pt-28 md:min-h-[calc(100vh-5rem)]">
					<div className="mx-auto grid w-full max-w-[1120px] items-center gap-12 md:grid-cols-2">
						<div>
							<div className={`${shimmer} h-3 w-28 bg-zinc-900`} />
							<div className={`${shimmer} mt-6 h-12 w-56 max-w-full bg-zinc-900`} />
							<div className={`${shimmer} mt-4 h-8 w-72 max-w-full bg-zinc-900`} />
							<div className={`${shimmer} mt-6 h-4 w-full max-w-xl bg-zinc-900`} />
							<div className={`${shimmer} mt-3 h-4 w-5/6 max-w-xl bg-zinc-900`} />
							<div className={`${shimmer} mt-3 h-4 w-4/6 max-w-xl bg-zinc-900`} />
							<div className="mt-10 flex gap-4">
								<div className={`${shimmer} h-12 w-12 rounded-full bg-zinc-900`} />
								<div className={`${shimmer} h-12 w-12 rounded-full bg-zinc-900`} />
								<div className={`${shimmer} h-12 w-12 rounded-full bg-zinc-900`} />
							</div>
						</div>
						<div className="relative aspect-square max-h-[28rem] w-full overflow-hidden bg-zinc-900 md:aspect-auto md:h-[28rem]">
							<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(139,124,255,0.35),rgba(0,0,0,0.2)_42%,rgba(0,0,0,0.45))]" />
							<div className={`${shimmer} absolute inset-0`} />
						</div>
					</div>
				</section>

				<section className="px-5 pb-16 pt-20 md:pb-24 md:pt-28">
					<div className="mx-auto max-w-[1120px]">
						<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
							Skills
						</p>
						<div className={`${shimmer} mt-4 h-10 w-40 bg-zinc-900`} />
						<ul className="mt-8 grid grid-cols-1 border-t border-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
							{[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
								<li
									key={item}
									className="flex items-center gap-3 border-b border-zinc-800 py-4"
								>
									<div className={`${shimmer} h-4 w-4 shrink-0 bg-zinc-900`} />
									<div className={`${shimmer} h-3 w-24 bg-zinc-900`} />
								</li>
							))}
						</ul>
					</div>
				</section>

				<section className="px-5 pb-16 pt-20 md:pb-24 md:pt-28">
					<div className="mx-auto max-w-[1120px]">
						<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
							Projects
						</p>
						<div className={`${shimmer} mt-4 h-10 w-48 bg-zinc-900`} />
						<ul className="project-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
							{[0, 1, 2].map((item) => (
								<li key={item}>
									<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
										<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(139,124,255,0.45),rgba(0,0,0,0.22)_42%,rgba(0,0,0,0.5))]" />
										<div className={`${shimmer} absolute inset-0`} />
									</div>
									<div className={`${shimmer} mt-4 h-4 w-2/3 bg-zinc-900`} />
								</li>
							))}
						</ul>
					</div>
				</section>
			</main>
		</div>
	);
}
