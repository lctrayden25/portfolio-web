"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import ProjectBox from "../ProjectBox";
import { Url } from "url";
import InfoModal from "../InfoModal";
import SkillTag from "../SkillTag";
import { projectData } from "@/utils/dataset";

type ProjectType = {
	title: string;
	imgSrc: string;
	url: Url | string;
	tags: string[] | [string];
	descriptions: string[]
	key: string;
}[];

const Projects = () => {
	const [projectKey, setProjectKey] = useState<string | undefined>("");
	const [info, setInfo] = useState<ProjectType>();
	const [isOpen, setIsOpen] = useState<boolean>(false);

	const projectArr: ProjectType = useMemo(() => {
		return projectData;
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
								onOpen={() => onOpen(project?.key)}
							/>
						);
					})}
				</div>
			</div>
			<InfoModal title={info?.[0]?.title} onClose={onClose} isOpen={isOpen}>
				<div className="flex flex-col gap-4">
					<div className="flex gap-5 items-center flex-wrap">
						{info &&
							info?.[0]?.tags?.map((tag) => <SkillTag key={tag} skill={tag} />)}
					</div>
					<ul className="flex flex-col gap-5 mt-5 list-disc px-5 pr-0">
						{info?.[0]?.descriptions?.map((desc, index) => {
							return <li key={index}>{desc}</li>
						})}
					</ul>
				</div>
			</InfoModal>
		</div>
	);
};

export default Projects;
