import React from "react";
import swanson from "@/public/images/swanson.png";
import campbells from "@/public/images/campbells.png";
import ephmall from "@/public/images/ephmall.png";
import ProjectBox from "../ProjectBox";

const Projects = () => {
	const projectArr = [
		{
			title: "Swanson Cooking",
			imgSrc: swanson.src,
			url: "#",
			tags: ["PHP", "WordPress", "MySQL", "JavaScript"],
		},
		{
			title: "Campbells Kitchen",
			imgSrc: campbells.src,
			url: "#",
			tags: ["PHP", "WordPress", "MySQL", "JavaScript"],
		},
		{
			title: "Ephmall",
			imgSrc: ephmall.src,
			url: "#",
			tags: ["PHP", "WooCommerece", "MySQL", "Bootstrap", "Jquery"],
		},
	];

	return (
		<div className="w-full">
			<div className="max-w-[1240px] mx-auto px-2 py-16">
				<p className="text-xl tracking-widest uppercase">Projects</p>
				<div className="grid md:grid-cols-2 gap-8">
					{projectArr?.map((project) => {
						return (
							<ProjectBox
								key={project?.title}
								title={project?.title}
								imgSrc={project?.imgSrc}
								url={project?.url}
								tags={"s"}
							/>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default Projects;
