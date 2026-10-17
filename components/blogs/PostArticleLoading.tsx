import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

export default function PostArticleLoading() {
	return (
		<main className={sitePageMainClass}>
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
	);
}