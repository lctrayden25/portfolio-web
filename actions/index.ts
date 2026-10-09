"use server";
import { getDomain } from "@/lib/frontend/helper";
import { ProjectStatus } from "@/utils/constant";

export const getProjects = async (): Promise<any[] | undefined> => {
	const { domain } = getDomain();
	try {
		const res = await fetch(
			`${domain}/api/project?status=${ProjectStatus.Published}`,
			{
				method: "GET",
				credentials: "include",
				headers: {
					"Content-Type": "application/json",
				},
				next: {
					revalidate: 0, // revalidate on each request
					tags: ["projects"],
				},
			}
		);
		const data = await res?.json();

		return data || [];
	} catch (error) {
		console.log(error);
	}
};
