"use client";

import React, { useState } from "react";
import swanson from "@/public/images/swanson.png";
import campbells from "@/public/images/campbells.png";
import ephmall from "@/public/images/ephmall.png";
import ProjectBox from "../ProjectBox";
import { Url } from "url";
import InfoModal from "../InfoModal";

type ProjectType = {
	title: string;
	imgSrc: string;
	url: Url | string;
	tags: string | string[];
	key: string;
}[];

const Projects = () => {
	const projectArr: ProjectType = [
		{
			title: "Swanson Cooking",
			imgSrc: swanson.src,
			url: "",
			tags: ["PHP", "WordPress", "MySQL", "JavaScript"],
			key: "swansoncooking",
		},
		{
			title: "Campbells Kitchen",
			imgSrc: campbells.src,
			url: "",
			tags: ["PHP", "WordPress", "MySQL", "JavaScript"],
			key: "campbellskitchen",
		},
		{
			title: "Ephmall",
			imgSrc: ephmall.src,
			url: "",
			tags: ["PHP", "WooCommerece", "MySQL", "Bootstrap", "Jquery"],
			key: "ephmall",
		},
	];

	const [isOpen, setIsOpen] = useState<boolean>(false);
	const onClose = () => {
		setIsOpen(false);
	};
	const onOpen = () => {
		setIsOpen(true);
	};

	return (
		<div id="projects" className="w-full">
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
								tags={""}
								onOpen={onOpen}
							/>
						);
					})}
				</div>
			</div>
			<InfoModal title={"title"} onClose={onClose} isOpen={isOpen}>
				content
			</InfoModal>
		</div>
	);
};

export default Projects;
