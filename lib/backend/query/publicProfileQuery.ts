import { revalidateTag, unstable_cache } from "next/cache";
import dbConnect from "@/lib/backend/dbConnect";
import Admins from "@/models/admins";
import { text } from "../helper";

export type ContactItem = {
	link: string;
	slug: string;
};

export type Contacts = {
	github?: ContactItem;
	linkedin?: ContactItem;
	contactEmail?: ContactItem;
};

export type PublicProfile = {
	jobTitle: string;
	heading: string;
	subheading: string;
	description: string;
	image: string;
	contacts: Contacts | null;
};

const PROFILE_TAG = "public-profile";

const emptyProfile: PublicProfile = {
	jobTitle: "",
	heading: "",
	subheading: "",
	description: "",
	image: "",
	contacts: null,
};

function contactItem(value: unknown, slug: string): ContactItem | undefined {
	if (typeof value === "string") {
		const link = value.trim();
		return link ? { link, slug } : undefined;
	}
	if (!value || typeof value !== "object") return undefined;
	const link = text((value as { link?: unknown }).link).trim();
	if (!link) return undefined;
	const storedSlug = text((value as { slug?: unknown }).slug).trim();
	return { link, slug: storedSlug || slug };
}

export function contactsOf(raw: unknown): Contacts | null {
	if (!raw || typeof raw !== "object") return null;
	const record = raw as Record<string, unknown>;
	const contacts: Contacts = {};
	const github = contactItem(record.github, "github");
	const linkedin = contactItem(record.linkedin, "linkedin");
	const contactEmail = contactItem(record.contactEmail, "contactEmail");
	if (github) contacts.github = github;
	if (linkedin) contacts.linkedin = linkedin;
	if (contactEmail) contacts.contactEmail = contactEmail;
	return github || linkedin || contactEmail ? contacts : null;
}

async function readProfile(): Promise<PublicProfile> {
	await dbConnect();
	const admin = await Admins.findOne()
		.select("jobTitle heading subheading description image contacts")
		.lean();
	if (!admin || Array.isArray(admin)) return emptyProfile;

	return {
		jobTitle: text(admin.jobTitle),
		heading: text(admin.heading),
		subheading: text(admin.subheading),
		description: text(admin.description),
		image: text(admin.image),
		contacts: contactsOf(admin.contacts),
	};
}

const readCachedProfile = unstable_cache(readProfile, ["public-profile-v2"], {
	tags: [PROFILE_TAG],
});

export async function getPublicProfile() {
	try {
		return await readCachedProfile();
	} catch (error) {
		console.log(error);
		return emptyProfile;
	}
}

export async function refreshPublicProfile() {
	await revalidateTag(PROFILE_TAG, { expire: 0 });
}
