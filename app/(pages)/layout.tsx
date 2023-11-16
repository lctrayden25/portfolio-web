import "./globals.css";
import { Inter } from "next/font/google";
// import { AnimatePresence } from "framer-motion";
// import FramerMotionProvider from "@/provider/FramerMotionProvider";
import ReduxProvider from "@/provider/ReduxProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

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
			<body className={inter.className}>
				<ReduxProvider>
					{/* <Navbar /> */}
					{children}
					{/* </AnimateWrapper> */}
					{/* </FramerMotionProvider> */}
				</ReduxProvider>
			</body>
		</html>
	);
}
