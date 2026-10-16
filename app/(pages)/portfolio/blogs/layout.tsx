import SiteHeader from "@/components/layout/SiteHeader";
import { hasSession } from "@/lib/backend/helper";
import {
	blogsLink,
	blogsPageLinks,
	portfolioLink,
} from "@/lib/frontend/helper/navbarLinks";

export default async function BlogsLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={blogsLink.href}
				loggedIn={await hasSession()}
				links={blogsPageLinks}
			/>
			{children}
		</div>
	);
}
