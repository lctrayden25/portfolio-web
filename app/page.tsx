"use client";

import About from "@/components/homepage/About";
import Skills from "@/components/homepage/Skills";
import Projects from "@/components/homepage/Projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// import Contact from "@/components/sections/Contact";

export default function Home() {
	return (
		<>
			<Navbar />
			<About />
			<Skills />
			<Projects />
			<Footer />
			{/* <Contact /> */}
		</>
	);
}
