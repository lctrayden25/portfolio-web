"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import contact from "@/public/images/contact.jpeg";
import { HiOutlineChevronDoubleUp } from "react-icons/hi";
import Link from "next/link";
import { socialLink } from "../layout/social";
import emailjs from "@emailjs/browser";

type ContactForm = {
	name: string;
	phone: string;
	subject: string;
	message: string;
	email: string;
};

const Contact = () => {
	const formRef = useRef(null);
	const [contactForm, setContactForm] = useState<ContactForm>({
		name: "",
		phone: "",
		subject: "",
		message: "",
		email: "",
	});

	const handleFormChange = (e: any) => {
		const { name, value } = e.target;
		setContactForm({
			...contactForm,
			[name]: value,
		});
	};

	const onContactSubmit = async (e: any) => {
		e.preventDefault();

		const res = await emailjs.sendForm(
			process.env.NEXT_PUBLIC_CONTACT_FORM_SERVICE_ID as any,
			process.env.NEXT_PUBLIC_CONTACT_TEMPLATE_FORM_ID as any,
			formRef?.current as any,
			process.env.NEXT_PUBLIC_CONTACT_PUBLIC_KEY
		);

		console.log(res);
	};

	return (
		<div id="contact" className="w-full h-full">
			<div className="max-w-[1240px] m-auto px-5  w-full">
				<p className="text-xl tracking-widest uppercase text-[#5651e5]">
					{"Contact"}
				</p>
				<h2 className="py-4">{"Get In Touch"}</h2>
				<div className="grid lg:grid-cols-5 gap-8 h-full">
					{/* left */}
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
							<div className="flex gap-5 py-4 items-center">
								{socialLink?.map((link) => (
									<Link
										key={link?.key}
										href={link?.href}
										target={link?.href ? "_blank" : "_self"}
									>
										<div className="rounded-full shadow-lg shadow-gray-400 cursor-pointer p-3 hover:scale-105 ease-in duration-500">
											{link?.icon}
										</div>
									</Link>
								))}
							</div>
						</div>
					</div>

					{/* right */}
					<div className="col-span-3 w-full h-auto shadow-xl shadow-gray-400 rounded-xl lg:p-4">
						<div className="p-4">
							<div className="py-4">
								<form
									// action="https://getform.io/f/08ebcd37-f5b5-45be-8c13-714f011ce060"
									method="POST"
									encType="multipart/form-data"
									ref={formRef}
									onSubmit={onContactSubmit}
								>
									<div className="grid md:grid-cols-2 gap-4 w-full py-2">
										<div className="flex flex-col">
											<label className="uppercase text-sm py-2">Name</label>
											<input
												className="border-2 rounded-lg p-3 flex border-gray-300"
												type="text"
												name="name"
												onChange={handleFormChange}
												value={contactForm.name}
												placeholder="Enter your name"
											/>
										</div>
										<div className="flex flex-col">
											<label className="uppercase text-sm py-2">
												Phone Number
											</label>
											<input
												className="border-2 rounded-lg p-3 flex border-gray-300"
												type="text"
												name="phone"
												onChange={handleFormChange}
												value={contactForm.phone}
												placeholder="Enter your phone number"
											/>
										</div>
									</div>
									<div className="flex flex-col py-2">
										<label className="uppercase text-sm py-2">Email</label>
										<input
											className="border-2 rounded-lg p-3 flex border-gray-300"
											type="email"
											name="email"
											onChange={handleFormChange}
											value={contactForm.email}
											placeholder="Enter your email"
										/>
									</div>
									<div className="flex flex-col py-2">
										<label className="uppercase text-sm py-2">Subject</label>
										<input
											className="border-2 rounded-lg p-3 flex border-gray-300"
											type="text"
											name="subject"
											onChange={handleFormChange}
											value={contactForm.subject}
											placeholder="Enter the email subject"
										/>
									</div>
									<div className="flex flex-col py-2">
										<label className="uppercase text-sm py-2">Message</label>
										<textarea
											className="border-2 rounded-lg p-3 border-gray-300"
											rows={10}
											name="message"
											onChange={handleFormChange}
											value={contactForm.message}
											placeholder="Let's talk..."
										></textarea>
									</div>
									<button className="w-full p-4 text-gray-100 mt-4">
										Send Message
									</button>
								</form>
							</div>
						</div>
					</div>
				</div>
				<div
					className="flex justify-center py-16"
					onClick={() => {
						window.scrollTo(0, 0);
					}}
				>
					<div className="rounded-full shadow-lg shadow-gray-400 p-4 cursor-pointer hover:scale-110 ease-in duration-300">
						<HiOutlineChevronDoubleUp size={30} />
					</div>
				</div>
			</div>
		</div>
	);
};

export default Contact;
