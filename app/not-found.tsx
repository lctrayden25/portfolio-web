import SiteHeader from "@/components/layout/SiteHeader";
import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";
import { hasSession } from "@/lib/backend/helper";
import { notFoundLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";
import Link from "next/link";

const NotFound = async () => {
	return (
		<div className="dark min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				loggedIn={await hasSession()}
				links={notFoundLinks}
			/>
			<main className={sitePageMainClass}>
				<div className="mx-auto max-w-[1120px]">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						404
					</p>
					<h2 className="py-4 text-zinc-100">Page not found</h2>
					<p className="max-w-xl text-zinc-400">
						That address does not match a page on this site.
					</p>
					<Link
						href="/portfolio"
						className="mt-10 inline-block text-sm uppercase tracking-[0.18em] text-[#8b7cff]"
					>
						Back to portfolio
					</Link>
				</div>
			</main>
		</div>
	);
};

export default NotFound;
