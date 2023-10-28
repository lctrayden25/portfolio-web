"use client";

import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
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
