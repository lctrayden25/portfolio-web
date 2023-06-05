"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import swanson from "@/public/images/swanson.png";
import campbells from "@/public/images/campbells.png";
import ephmall from "@/public/images/ephmall.png";
import orientalPatron from "@/public/images/oriental-patron.png";
import hectoron from "@/public/images/hectoron.png";
import charityToday from "@/public/images/charity-today.png";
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
	const [projectKey, setProjectKey] = useState<string | undefined>("");
	const [info, setInfo] = useState<ProjectType>();
	const [isOpen, setIsOpen] = useState<boolean>(false);

	const projectArr: ProjectType = useMemo(() => {
		return [
			{
				title: "Charity Today",
				imgSrc: charityToday.src,
				url: "",
				tags: ["React.js", "Next.js", "Apollo GraphQL", "Ant Design"],
				key: "charityToday",
			},
			{
				title: "Ephmall",
				imgSrc: ephmall.src,
				url: "",
				tags: ["PHP", "WooCommerece", "MySQL", "Bootstrap", "Jquery"],
				key: "ephmall",
			},
			{
				title: "Campbells Kitchen",
				imgSrc: campbells.src,
				url: "",
				tags: ["PHP", "WordPress", "MySQL", "JavaScript"],
				key: "campbellskitchen",
			},
			{
				title: "Swanson Cooking",
				imgSrc: swanson.src,
				url: "",
				tags: ["PHP", "WordPress", "MySQL", "JavaScript"],
				key: "swansoncooking",
			},
			{
				title: "Hectoron",
				imgSrc: hectoron.src,
				url: "",
				tags: ["PHP", "Jquery", "JavaScript"],
				key: "hectoron",
			},
			{
				title: "Oriental Patron",
				imgSrc: orientalPatron.src,
				url: "",
				tags: ["PHP", "Laravel", "Bootstrap", "Jquery"],
				key: "orientalPatron",
			},
		];
	}, []);

	const onClose = () => {
		setIsOpen(false);
		setProjectKey(undefined);
	};
	const onOpen = (key: string) => {
		setIsOpen(true);
		setProjectKey(key);
	};

	useEffect(() => {
		if (projectKey) {
			setInfo(projectArr?.filter((pj) => pj?.key === projectKey) as any);
		}
	}, [projectArr, projectKey]);

	return (
		<div id="projects" className="w-full">
			<div className="max-w-[1240px] mx-auto px-5 py-16">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					{"Projects"}
				</p>
				<h2 className="py-4">{"What I've Bulit"}</h2>
				<div className="grid md:grid-cols-2 gap-8">
					{projectArr?.map((project) => {
						return (
							<ProjectBox
								key={project?.key}
								title={project?.title}
								imgSrc={project?.imgSrc}
								url={project?.url}
								tags={""}
								onOpen={() => onOpen(project?.key)}
							/>
						);
					})}
				</div>
			</div>
			<InfoModal title={info?.[0]?.title} onClose={onClose} isOpen={isOpen}>
				{info && info?.[0]?.title}
			</InfoModal>
		</div>
	);
};

export default Projects;
