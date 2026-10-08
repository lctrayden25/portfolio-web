import { socialLink } from "@/components/layout/social";
import HeroStage from "@/components/portfolio/HeroStage";

export default function Hero() {
	return (
		<section id="about" className="px-5 pb-16 pt-28 md:min-h-screen">
			<div className="mx-auto grid w-full max-w-[1120px] items-center gap-12 md:grid-cols-2">
				<div>
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Software Engineer
					</p>
					<h1 className="py-4 text-zinc-100">
						{"Hi, I'm "}
						<span className="text-[#8b7cff]">Rayden</span>
					</h1>
					<p className="text-2xl text-zinc-300 md:text-4xl">Frontend Full-stack Developer</p>
					<p className="mt-6 max-w-xl leading-8 text-zinc-400">
						{
							"With 5+ years of experience building web and business applications. Strong in React, Next.js, and TypeScript, with hands-on experience integrating GraphQL APIs, developing NestJS APIs, and configuring deployments on Google Cloud Platform."
						}
					</p>
					<div className="mt-10 flex gap-4">
						{socialLink.map((link) => (
							<a
								key={link.key}
								href={link.href}
								target={link.href.startsWith("mailto:") ? undefined : "_blank"}
								rel={
									link.href.startsWith("mailto:")
										? undefined
										: "noreferrer"
								}
								className="rounded-full border border-zinc-700 p-3 text-zinc-100 hover:border-[#8b7cff]"
							>
								{link.icon}
							</a>
						))}
					</div>
				</div>
				<HeroStage />
			</div>
		</section>
	);
}
