// "use client";
// import AnimateWrapper from "@/components/animation/AnimateWrapper";
// import ReduxProvider from "@/provider/ReduxProvider";
// import ThemeProvider from "@/provider/ThemeProvider";
import { redirect } from "next/navigation";
import React from "react";

// import About from "@/components/homepage/About";
// import Skills from "@/components/homepage/Skills";
// import Projects from "@/components/homepage/Projects";
// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";
// import AnimateWrapper from "@/components/animation/AnimateWrapper";
// // import Contact from "@/components/sections/Contact";

// export default function Home() {
// 	return (
// 		<AnimateWrapper>
// 			<Navbar />
// 			<About />
// 			<Skills />
// 			<Projects />
// 			<Footer />
// 			{/* <Contact /> */}
// 		</AnimateWrapper>
// 	);
// }

export default function Index({ children }: { children: React.ReactNode }) {
	redirect("/portfolio");
	// return <>{children}</>;
}
