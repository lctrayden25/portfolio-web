"use client";

import { sitePortfolioSectionClass } from "@/components/layout/SiteHeaderShell";
import { IconPreview } from "@/lib/frontend/helper/iconPacks";
import { IconItem } from "@/lib/backend/query/iconQuery";

const itemClass =
	"group flex items-center gap-3 border border-zinc-800 px-4 py-4 text-zinc-300 transition-colors duration-300 hover:border-[#8b7cff]";

const iconClass =
	"h-5 w-5 shrink-0 text-zinc-400 transition-colors duration-300 group-hover:text-[#8b7cff]";

export default function Skills({
	skills,
	icons,
}: {
	skills: string[];
	icons: IconItem[];
}) {
	return (
		<section id="skills" className={sitePortfolioSectionClass}>
			<div className="mx-auto max-w-[1120px]">
				<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
					Skills
				</p>
				<h2 className="py-4 text-zinc-100">What I Use</h2>
				<ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
					{skills.map((skill) => {
						const icon = icons.find((item) => item.name === skill);
						return (
							<li key={skill} className={itemClass}>
								{icon ? (
									<IconPreview
										pack={icon.pack}
										icon={icon.icon}
										className={iconClass}
									/>
								) : (
									<span className="inline-block h-5 w-5 shrink-0" aria-hidden />
								)}
								<span className="text-sm tracking-wide">{skill}</span>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
