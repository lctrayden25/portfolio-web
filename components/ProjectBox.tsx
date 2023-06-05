import React, { Ref } from "react";
import { Url } from "url";
import Image from "next/image";
import Link from "next/link";

type ProjectBoxProps = {
	imgSrc: string;
	title: string;
	url?: Url | string;
	tags?: string | string[] | React.ReactNode;
	onOpen?: (data?: any) => void;
};

const ProjectBox = ({
	imgSrc,
	title,
	url,
	tags,
	onOpen = (data?: any) => undefined,
}: ProjectBoxProps) => {
	return (
		<div className="relative flex items-center justify-center h-auto w-full shadow-xl shadow-gray-400 rounded-xl p-4 group hover:bg-gradient-to-r from-[#5651e5] to-[#709dff] hover:scale-105 ease-in duration-500">
			<Image
				src={imgSrc}
				alt="swanson"
				width="560"
				height="400"
				className="rounded-xl group-hover:opacity-10 w-full"
			/>
			<div className="hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-full">
				<h3 className="text-2xl text-white tracking-wider text-center">
					{title}
				</h3>
				<div className="pb-10 pt-2 text-white text-center">{tags}</div>
				<div
					className="text-center py-2 rounded-lg bg-white text-gray-700 font-bold text-md md:text-lg cursor-pointer max-w-[160px] max-h-[100px] mx-auto"
					onClick={onOpen}
				>
					{"More Info"}
				</div>
			</div>
		</div>
	);
};

export default ProjectBox;
