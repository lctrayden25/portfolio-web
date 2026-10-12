import "./globals.css";
import { Inter, Raleway } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteEnter from "@/components/layout/SiteEnter";
import { cn } from "@/lib/frontend/helper";
import Image from "next/image";

export const raleway = Raleway({ subsets: ['latin'], display: 'swap' });

// const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Portfolio of Rayden Li",
	description: "Software Engineer",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="bg-[#07080d]">
			<head>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="theme-color" content="#07080d" />
				<meta name="description" content="Rayden Li's Portfolio" />
				<link
					rel="icon"
					type="image/png"
					href="/favicon/favicon-96x96.png"
					sizes="96x96"
				/>
				<link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
				<link rel="shortcut icon" href="/favicon/favicon.ico" />
				<link
					rel="apple-touch-icon"
					sizes="180x180"
					href="/favicon/apple-touch-icon.png"
				/>
				<link rel="manifest" href="/site.webmanifest" />
			</head>
			<body className={cn(raleway.className, "bg-[#07080d] text-zinc-100")}>
				<SiteEnter />
				{children}
				<SpeedInsights />
			</body>
		</html>
	);
}
