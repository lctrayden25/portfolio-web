import HomeLink from "@/components/layout/HomeLink";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

export default function PostArticleLoading() {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<header className="border-b border-zinc-800 bg-[#07080d]">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center px-5 md:px-0">
					<HomeLink href="/portfolio" />
				</div>
				<div className={`${shimmer} h-0.5 w-full bg-zinc-900`} />
			</header>
			<main className="px-5 py-16 md:py-24">
				<article className="mx-auto min-w-0 max-w-[50rem]">
					<div className={`${shimmer} h-4 w-20 bg-zinc-900`} />
					<div className={`${shimmer} mt-8 h-3 w-28 bg-zinc-900`} />
					<div className={`${shimmer} mt-4 h-10 w-full max-w-xl bg-zinc-900`} />
					<div className={`${shimmer} mt-4 h-3 w-40 bg-zinc-900`} />
					<div className="mt-10 space-y-4">
						<div className={`${shimmer} h-4 w-full bg-zinc-900`} />
						<div className={`${shimmer} h-4 w-full bg-zinc-900`} />
						<div className={`${shimmer} h-4 w-5/6 bg-zinc-900`} />
						<div className={`${shimmer} h-4 w-full bg-zinc-900`} />
						<div className={`${shimmer} h-4 w-4/5 bg-zinc-900`} />
						<div className={`${shimmer} mt-8 h-4 w-full bg-zinc-900`} />
						<div className={`${shimmer} h-4 w-5/6 bg-zinc-900`} />
						<div className={`${shimmer} h-4 w-3/4 bg-zinc-900`} />
					</div>
				</article>
			</main>
		</div>
	);
}
