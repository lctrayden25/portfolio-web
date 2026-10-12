import SiteHeader from "@/components/layout/SiteHeader";
import { hasSession } from "@/lib/backend/helper";
import { blogsLink, blogsPageLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";

export default async function BlogFrame({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={blogsLink.href}
				loggedIn={await hasSession()}
				links={blogsPageLinks}
			/>
			<main className="px-5 py-16 md:py-24">{children}</main>
		</div>
	);
}
