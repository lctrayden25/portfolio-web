import "./globals.css";
import { Inter } from "next/font/google";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { AnimatePresence } from "framer-motion";
// import FramerMotionProvider from "@/provider/FramerMotionProvider";
import ReduxProvider from "@/provider/ReduxProvider";
import AnimateWrapper from "@/components/animation/AnimateWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Rayden Li Portfolio",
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
				<ReduxProvider>
					{/* <FramerMotionProvider> */}
					{/* <AnimateWrapper> */}
						{children}
					{/* </AnimateWrapper> */}
					{/* </FramerMotionProvider> */}
				</ReduxProvider>
			</body>
		</html>
	);
}
