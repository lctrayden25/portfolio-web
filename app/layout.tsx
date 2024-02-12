import "./globals.css";
import { Inter } from "next/font/google";
// import { AnimatePresence } from "framer-motion";
// import FramerMotionProvider from "@/provider/FramerMotionProvider";
import ReduxProvider from "@/provider/ReduxProvider";
import { cn } from "@/lib/frontend";
import { useEffect } from "react";
import { useDarkMode } from "@/lib/frontend/hook";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Rayden Li - Web Developer",
	description:
		"A web developer who specializing in building exceptional digital experience.",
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
			</body>
		</html>
	);
}
