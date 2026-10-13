import { socialLinkIconsMap } from "@/components/layout/social";
import HeroStage from "@/components/portfolio/HeroStage";
import { PublicProfile } from "@/lib/backend/query/publicProfileQuery";

const iconKey = {
	github: "github",
	linkedin: "linkedin",
	contactEmail: "mail",
} as const;

function hrefFor(key: string, link: string) {
	if (key !== "contactEmail") return link;
	if (link.startsWith("mailto:")) return link;
	return `mailto:${link}`;
}

export default function Hero({ publicProfile }: { publicProfile: PublicProfile }) {
	const contacts = Object.entries(publicProfile.contacts ?? {}).filter(
		(entry): entry is [string, { link: string; slug: string }] => {
			const value = entry[1];
			return Boolean(value && typeof value.link === "string" && value.link);
		}
	);

	return (
		<section id="about" className="px-5 pb-16 pt-28 md:min-h-screen">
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
					{contacts.length > 0 ? (
						<div className="mt-10 flex gap-4">
							{contacts.map(([key, value]) => {
								const icon =
									socialLinkIconsMap[iconKey[key as keyof typeof iconKey]];
								if (!icon) return null;
								const isMail = key === "contactEmail";
								return (
									<a
										key={value.slug || key}
										href={hrefFor(key, value.link)}
										target={isMail ? undefined : "_blank"}
										rel={isMail ? undefined : "noreferrer"}
										className="rounded-full border border-zinc-700 p-3 text-zinc-100 hover:border-[#8b7cff]"
									>
										{icon}
									</a>
								);
							})}
						</div>
					) : null}
				</div>
				<HeroStage />
			</div>
		</section>
	);
}
