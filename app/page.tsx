import About from "@/components/sections/About";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
	return (
		<>
			<Navbar />
			<About />
      <Skills />
      <Projects />
      <Contact />
		</>
	);
}
