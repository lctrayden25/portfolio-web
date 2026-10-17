import HomeLink from "@/components/layout/HomeLink";
import SiteHeaderShell, {
	sitePageMainClass,
} from "@/components/layout/SiteHeaderShell";

const shimmer =
	"relative overflow-hidden before:absolute before:inset-0 before:animate-[loading-shimmer_1.8s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-[#8b7cff]/35 before:to-transparent motion-reduce:before:animate-none";

export default function Loading() {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeaderShell>
				<HomeLink />
			</SiteHeaderShell>
			<main className={sitePageMainClass}>
				<div className="mx-auto max-w-[50rem]">
					<div className={`${shimmer} h-4 w-20 bg-zinc-900`} />
					<p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<div className={`${shimmer} mt-4 h-10 w-32 bg-zinc-900`} />
					<div className="mt-8 flex w-full flex-col gap-8">
						<div className="flex flex-col gap-2">
							<div className={`${shimmer} h-3 w-14 bg-zinc-900`} />
							<div className={`${shimmer} h-12 w-full bg-zinc-900`} />
						</div>
						<div className="flex flex-col gap-2">
							<div className={`${shimmer} h-3 w-20 bg-zinc-900`} />
							<div className={`${shimmer} h-12 w-full bg-zinc-900`} />
						</div>
						<div className="flex items-center justify-between">
							<div className={`${shimmer} h-4 w-16 bg-zinc-900`} />
							<div className={`${shimmer} h-4 w-16 bg-zinc-900`} />
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
