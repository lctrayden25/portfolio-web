import "./globals.css";
import { Inter } from "next/font/google";
import ReduxProvider from "@/provider/ReduxProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { cn } from "@/lib/frontend/helper";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Portfolio of Rayden Li",
	description: "Software Engineer",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	console.log("testing");
	return (
		<html lang="en">
			<head>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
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
			<body className={cn(inter.className, "bg-[#ecf0f3] dark:bg-gray-950")}>
				<ReduxProvider>{children}</ReduxProvider>
				<SpeedInsights />
			</body>
		</html>
	);
}
