import { absoluteUrl } from "@/lib/frontend/helper/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: [
				"/portfolio/dashboard",
				"/portfolio/dashboard/",
				"/portfolio/login",
				"/portfolio/login/",
				"/portfolio/blogs/edit",
				"/portfolio/blogs/edit/",
			],
		},
		sitemap: absoluteUrl("/sitemap.xml"),
	};
}
