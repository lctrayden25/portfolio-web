import AccessNotice from "@/components/layout/AccessNotice";
import SiteHeader from "@/components/layout/SiteHeader";
import { hasSession } from "@/lib/backend/helper";
import { notFoundLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";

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
					<AccessNotice
						title="Link unavailable"
						description="This visitor link is expired or already used. Ask for a new one if you still need access."
						actionHref="/portfolio"
						actionLabel="Back to portfolio"
					/>
				</div>
			</main>
		</div>
	);
}
