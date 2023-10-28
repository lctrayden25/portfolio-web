import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatePresence } from "framer-motion";
import FramerMotionProvider from "@/provider/FramerMotionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Rayden Li: Personal Portfolio",
	description: "Web Developer",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className={inter.className}>
				<FramerMotionProvider>
					{/* <Navbar /> */}
					{children}
					{/* <Footer /> */}
				</FramerMotionProvider>
			</body>
		</html>
	);
}
