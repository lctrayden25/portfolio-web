import React from "react";
import Image from "next/image";
import contact from "@/public/images/contact.jpeg";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";

const Contact = () => {
	return (
		<div className="w-full lg:h-screen">
			<div className="max-w-[1240px] m-auto px-2 py-16 w-full">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					{"Contact"}
				</p>
				<h2 className="py-4">{"Get In Touch"}</h2>
				<div className="grid lg:grid-cols-5 gap-8">
					<div className="col-span-3 lg:col-span-2 w-full h-full shadow-xl shadow-gray-400 rounded-xl p-4">
						<div className="lg:p-4 h-full ">
							<Image
								src={contact?.src}
								width="500"
								height="500"
								alt="contact"
								className="rounded-xl hover:scale-105 ease-in duration-300"
							/>
							<div>
								<h2 className="py-3">{"Rayden Li"}</h2>
								<p>Web Developer</p>
								<p className="py-4">
									{
										"I'm available for freelance or full-time position. Contact me and let's talk."
									}
								</p>
							</div>
							<div className="flex gap-5 pt-4 items-center">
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
			</div>
		</div>
	);
};

export default Contact;
