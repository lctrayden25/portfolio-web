"use client";

import React, { useCallback, useEffect, useState } from "react";
import ProjectBox from "../ProjectBox";
import { Url } from "url";
import InfoModal from "../InfoModal";
import SkillTag from "../SkillTag";
import { projectData } from "@/utils/dataset";
import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
import { ProjectStatus } from "@/utils/constant";
import Spinner from "../animation/Spinner";
import { motion } from "framer-motion";
import Skeleton from "../Skeleton";

type ProjectType = {
	name: string;
	imageSrc: string;
	url: Url | string;
	tags: string;
	descriptions: string;
	_id: string;
}[];

const Projects = () => {
	const [projectKey, setProjectKey] = useState<string | undefined>("");
	const [info, setInfo] = useState<ProjectType>();
	const [projects, setProjects] = useState<ProjectType>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const { domain } = useApiDomain();

	const fetchProjectList = useCallback(async () => {
		setIsLoading(true);
		try {
			const res = await fetch(
				`${domain}/api/project?status=${ProjectStatus.Published}`,
				{
					method: "GET",
					credentials: "include",
				}
			);
			const data = await res?.json();
			if (data) {
				setProjects(data);
				setIsLoading(false);
			}
		} catch (error) {
			console.log(error);
			setIsLoading(false);
		}
	}, [domain]);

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
			setInfo(projects?.filter((pj) => pj?._id === projectKey));
		}
	}, [projects, projectKey]);

	useEffect(() => {
		fetchProjectList();
	}, [fetchProjectList]);

	return (
		<motion.div id="projects" className="w-full">
			<div className="max-w-[1240px] mx-auto px-5 py-16">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					{"Projects"}
				</p>
				<h2 className="py-4 dark:text-white">{"What I've Bulit"}</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{projects &&
						projects?.length > 0 &&
						projects?.map((project) => {
							return (
								<ProjectBox
									key={project?._id}
									name={project?.name}
									imageSrc={project?.imageSrc}
									// url={project?.url}
									onOpen={() => onOpen(project?._id)}
								/>
							);
						})}
					{/* {isLoading && <Skeleton isLoading={isLoading} />} */}
				</div>
			</div>
			<InfoModal title={info?.[0]?.name} onClose={onClose} isOpen={isOpen}>
				<div className="flex flex-col gap-4">
					<div className="flex gap-5 items-center flex-wrap">
						{info &&
							info?.[0]?.tags
								?.split("\n")
								?.map((tag) => <SkillTag key={tag} skill={tag} />)}
					</div>
					<ul className="flex flex-col gap-5 mt-5 list-disc px-5 pr-0">
						{info?.[0]?.descriptions?.split("\n")?.map((desc, index) => {
							return <li key={index}>{desc}</li>;
						})}
					</ul>
				</div>
			</InfoModal>
		</motion.div>
	);
};

export default Projects;
