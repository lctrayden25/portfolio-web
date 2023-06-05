import About from "@/components/sections/About";
import Navbar from "@/components/Navbar";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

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
