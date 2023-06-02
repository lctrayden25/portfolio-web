import React from "react";
import { AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

const Main = () => {
	return (
		<div className="w-full h-screen text-center">
			<div className="max-w-[1024px] w-full h-full mx-auto p-5 flex justify-center items-center">
				<div>
					<p className="uppercase tracking-widest text-sm text-gray-600">
						{"Let's build something together"}
					</p>
					<h1 className="py-2 md:py-4 text-gray-700">{"Hi, I'm Rayden"}</h1>
					<h1 className="py-2 text-gray-700">{"A Web developer"}</h1>
					<p className="p-4 max-w-[90%] sm:max-w-[70%] md:max-w-[80%] m-auto">
						{
							"I'm a web developer specializing in building exceptional digital experience"
						}
					</p>
					<div className="flex pt-10 gap-5 justify-between max-w-[300px] mx-auto items-center">
						<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
							<FaLinkedinIn size={25} className="" />
						</div>
						<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
							<FaGithub size={25} className="" />
						</div>
						<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
							<AiOutlineMail size={25} className="" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Main;
