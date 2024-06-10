"use client"
import About from "@/components/homepage/About";
import Skills from "@/components/homepage/Skills";
import Projects from "@/components/homepage/Projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimateWrapper from "@/components/animation/AnimateWrapper";

const Portfolio = () => {
	return (
		<AnimateWrapper>
			<Navbar />
			<About />
			<Skills />
			<Projects />
			<Footer />
		</AnimateWrapper>
	);
};

export default Portfolio;
