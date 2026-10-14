import SiteHeader from "@/components/layout/SiteHeader";
import { hasSession } from "@/lib/backend/helper";
import { notFoundLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";
import Link from "next/link";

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
                    <p className="max-w-xl text-zinc-400">
                        This visitor link is expired or already used. Ask for a new one if
                        you still need access.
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
}
