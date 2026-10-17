import { sitePortfolioSectionClass } from "@/components/layout/SiteHeaderShell";
import HeroContacts from "@/components/portfolio/HeroContacts";
import HeroStage from "@/components/portfolio/HeroStage";
import { PublicProfile } from "@/lib/backend/query/publicProfileQuery";

export default function Hero({ publicProfile }: { publicProfile: PublicProfile }) {
	const contacts = Object.entries(publicProfile.contacts ?? {}).filter(
		(entry): entry is [string, { link: string; slug: string }] => {
			const value = entry[1];
			return Boolean(value && typeof value.link === "string" && value.link);
		}
	);

	return (
		<section id="about" className={`${sitePortfolioSectionClass} md:min-h-screen`}>
			<div className="mx-auto grid w-full max-w-[1120px] items-center gap-12 md:grid-cols-2">
				<div>
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						{publicProfile.jobTitle}
					</p>
					<h1 className="py-4 text-zinc-100">
						<span className="text-[#8b7cff]">{publicProfile.heading}</span>
					</h1>
					<p className="text-2xl text-zinc-300 md:text-4xl">{publicProfile.subheading}</p>
					<p className="mt-6 max-w-xl leading-8 text-zinc-400">{publicProfile.description}</p>
					{contacts.length > 0 ? <HeroContacts contacts={contacts} /> : null}
				</div>
				<HeroStage />
			</div>
		</section>
	);
}
