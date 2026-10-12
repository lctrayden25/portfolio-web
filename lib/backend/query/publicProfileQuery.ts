import { revalidateTag, unstable_cache } from "next/cache";
import dbConnect from "@/lib/backend/dbConnect";
import Admins from "@/models/admins";

export type PublicProfile = {
	jobTitle: string;
	heading: string;
	subheading: string;
	description: string;
	image: string;
};

const PROFILE_TAG = "public-profile";

const emptyProfile: PublicProfile = {
	jobTitle: "",
	heading: "",
	subheading: "",
	description: "",
	image: "",
};

function text(value: unknown) {
	return typeof value === "string" ? value : "";
}

async function readProfile(): Promise<PublicProfile> {
	await dbConnect();
	const admin = await Admins.findOne()
		.select("jobTitle heading subheading description image")
		.lean();
	if (!admin || Array.isArray(admin)) return emptyProfile;

	return {
		jobTitle: text(admin.jobTitle),
		heading: text(admin.heading),
		subheading: text(admin.subheading),
		description: text(admin.description),
		image: text(admin.image),
	};
}

const readCachedProfile = unstable_cache(readProfile, ["public-profile"], {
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
