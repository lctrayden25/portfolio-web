import dbConnect from "@/lib/backend/dbConnect";
import { projectTagNames } from "@/lib/backend/helper/projectTags";
import { ACCOUNT_DATA_LIMIT, imageField, sessionAdminId, textField, unauthorized } from "@/lib/backend/helper";
import { refreshPublicProfile } from "@/lib/backend/query/publicProfileQuery";
import Admins from "@/models/admins";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function contactLink(value: unknown) {
	if (typeof value === "string") return value;
	if (value && typeof value === "object" && "link" in value) {
		const link = (value as { link?: unknown }).link;
		return typeof link === "string" ? link : "";
	}
	return "";
}

async function readAdmin(id: string) {
	await dbConnect();
	const admin = await Admins.findById(id)
		.select("email heading subheading description image jobTitle contacts skills")
		.lean();
	if (!admin || Array.isArray(admin)) return null;
	return {
		_id: String(admin._id),
		email: admin.email,
		jobTitle: admin.jobTitle ?? "",
		heading: admin.heading ?? "",
		subheading: admin.subheading ?? "",
		description: admin.description ?? "",
		image: admin.image ?? "",
		skills: projectTagNames(admin.skills),
		github: contactLink(admin.contacts?.github),
		linkedin: contactLink(admin.contacts?.linkedin),
		contactEmail: contactLink(admin.contacts?.contactEmail),
	};
}

export async function GET() {
	const id = await sessionAdminId();
	if (!id) return unauthorized();

	try {
		const admin = await readAdmin(id);
		if (!admin) return unauthorized();
		return NextResponse.json(admin);
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not load account" }, { status: 500 });
	}
}

export async function PATCH(req: NextRequest) {
	const id = await sessionAdminId();
	if (!id) return unauthorized();

	try {
		const body = await req.json();
		const heading = textField(body?.heading, ACCOUNT_DATA_LIMIT.heading);
		const subheading = textField(body?.subheading, ACCOUNT_DATA_LIMIT.subheading);
		const description = textField(body?.description, ACCOUNT_DATA_LIMIT.description);
		const image = imageField(body?.image);
		const jobTitle = textField(body?.jobTitle, ACCOUNT_DATA_LIMIT.jobTitle);
		const skills = projectTagNames(body?.skills);
		const github = textField(body?.github, ACCOUNT_DATA_LIMIT.github);
		const linkedin = textField(body?.linkedin, ACCOUNT_DATA_LIMIT.linkedin);
		const contactEmail = textField(
			body?.contactEmail,
			ACCOUNT_DATA_LIMIT.contactEmail
		);
		if (
			heading === null ||
			subheading === null ||
			description === null ||
			image === null ||
			jobTitle === null ||
			github === null ||
			linkedin === null ||
			contactEmail === null
		) {
			return NextResponse.json(
				{ error: "Check the profile fields and try again." },
				{ status: 400 }
			);
		}

		await dbConnect();
		const updated = await Admins.findByIdAndUpdate(
			id,
			{
				heading,
				subheading,
				description,
				image,
				jobTitle,
				skills,
				contacts: {
					github: { link: github, slug: "github" },
					linkedin: { link: linkedin, slug: "linkedin" },
					contactEmail: { link: contactEmail, slug: "contactEmail" },
				},
			},
			{ new: true }
		)
			.select("email heading subheading description image jobTitle contacts skills")
			.lean();
		if (!updated || Array.isArray(updated)) return unauthorized();

		refreshPublicProfile();
		return NextResponse.json({
			_id: String(updated._id),
			email: updated.email,
			jobTitle: updated.jobTitle ?? "",
			skills: projectTagNames(updated.skills),
			heading: updated.heading ?? "",
			subheading: updated.subheading ?? "",
			description: updated.description ?? "",
			image: updated.image ?? "",
			github: contactLink(updated.contacts?.github),
			linkedin: contactLink(updated.contacts?.linkedin),
			contactEmail: contactLink(updated.contacts?.contactEmail),
		});
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not save account" }, { status: 500 });
	}
}
