import SiteHeader from "@/components/layout/SiteHeader";
import { hasSession } from "@/lib/backend/helper";
import { notFoundLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";
import Link from "next/link";
import { AiOutlineLock } from "react-icons/ai";

const actionClass =
	"inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd]";

export default async function InvalidPage() {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				loggedIn={await hasSession()}
				links={notFoundLinks}
			/>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Visitor link
					</p>
					<h2 className="py-4 text-zinc-100">Link unavailable</h2>
					<div className="mt-4 max-w-xl border border-zinc-800 bg-[#0e1016] px-6 py-8">
						<div className="flex flex-col items-start gap-4">
							<span className="text-[#8b7cff]">
								<AiOutlineLock size={20} aria-hidden />
							</span>
							<div>
								<p className="text-sm uppercase tracking-[0.18em] text-zinc-300">
									Access required
								</p>
								<p className="mt-3 leading-7 text-zinc-400">
									This visitor link is expired or already used. Ask for a new
									one if you still need access.
								</p>
							</div>
							<Link href="/portfolio" className={`mt-2 ${actionClass}`}>
								Back to portfolio
							</Link>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
