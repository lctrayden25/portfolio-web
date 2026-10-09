import HomeLink from "@/components/layout/HomeLink";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

const PageLoading = () => {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<header className="border-b border-zinc-800 bg-[#07080d]">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center px-5 md:px-0">
					<HomeLink href="/portfolio" />
				</div>
				<div className={`${shimmer} h-0.5 w-full bg-zinc-900`} />
			</header>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Loading
					</p>
					<div className={`${shimmer} mt-6 h-12 w-64 bg-zinc-900`} />
					<div className={`${shimmer} mt-4 h-4 w-80 max-w-full bg-zinc-900`} />
					<ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
			</main>
		</div>
	);
};

export default PageLoading;
