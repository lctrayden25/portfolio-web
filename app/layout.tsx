import "./globals.css";
import { Raleway } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteEnter from "@/components/layout/SiteEnter";
import { cn } from "@/lib/frontend/helper";
import { siteUrl } from "@/lib/frontend/helper/site";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next"

export const raleway = Raleway({ subsets: ["latin"], display: "swap" });

const title = "Portfolio of Rayden Li";
const description =
	"Software engineer portfolio of Rayden Li — frontend and full-stack work with React, Next.js, and TypeScript.";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl()),
	title: {
		default: title,
		template: "%s | Rayden Li",
	},
	description,
	applicationName: "Rayden Li Portfolio",
	authors: [{ name: "Rayden Li" }],
	creator: "Rayden Li",
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "/",
		siteName: title,
		title,
		description,
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
	},
	icons: {
		icon: [
			{ url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
			{ url: "/favicon/favicon.svg", type: "image/svg+xml" },
		],
		shortcut: "/favicon/favicon.ico",
		apple: "/favicon/apple-touch-icon.png",
	},
	manifest: "/favicon/site.webmanifest",
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#07080d",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	console.log("dummy")
	return (
		<html lang="en" className="bg-[#07080d]">
			<body className={cn(raleway.className, "bg-[#07080d] text-zinc-100")}>
				<SiteEnter />
				{children}
				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
