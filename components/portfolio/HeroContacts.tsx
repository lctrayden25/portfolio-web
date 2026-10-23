"use client";

import ContactEmailTemplate from "@/components/portfolio/ContactEmailTemplate";
import { socialLinkIconsMap } from "@/components/layout/social";
import { useState } from "react";

const iconKey = {
	github: "github",
	linkedin: "linkedin",
	contactEmail: "mail",
} as const;

const iconButtonClass =
	"group rounded-full border border-zinc-700 p-3 text-zinc-100 transition-colors hover:border-[#8b7cff]";

type ContactItem = { link: string; slug: string };

export default function HeroContacts({
	contacts,
}: {
	contacts: [string, ContactItem][];
}) {
	const [mailOpen, setMailOpen] = useState(false);
	// const mail = contacts.find(([key]) => key === "contactEmail")?.[1];

	return (
		<>
			<div className="mt-10 flex gap-4">
				{contacts.map(([key, value]) => {
					const icon = socialLinkIconsMap[iconKey[key as keyof typeof iconKey]];
					if (!icon) return null;

					if (key === "contactEmail") {
						return (
							<button
								key={value.slug || key}
								type="button"
								aria-label="Send a message"
								className={iconButtonClass}
								onClick={() => setMailOpen(true)}
							>
								{icon}
							</button>
						);
					}

					return (
						<a
							key={value.slug || key}
							href={value.link}
							target="_blank"
							rel="noreferrer"
							className={iconButtonClass}
						>
							{icon}
						</a>
					);
				})}
			</div>
			<ContactEmailTemplate
				open={mailOpen}
				onClose={() => setMailOpen(false)}
			// toEmail={mail?.link}
			/>
		</>
	);
}
