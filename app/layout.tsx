import "./globals.css";
import { Inter } from "next/font/google";
import ReduxProvider from "@/provider/ReduxProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { cn } from "@/lib/frontend/helper";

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
	return (
		<html lang="en">
			<body className={cn(inter.className, "bg-[#ecf0f3] dark:bg-gray-950")}>
				<ReduxProvider>{children}</ReduxProvider>
				<SpeedInsights />
			</body>
		</html>
	);
}
