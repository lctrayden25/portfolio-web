"use client"
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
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
