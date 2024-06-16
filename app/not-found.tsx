import LinkButton from "@/components/LinkButton";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import React from "react";

const NotFound = () => {
	return (
		<AnimateWrapper>
			<div className="flex flex-col items-center justify-center h-screen max-w-2xl p-3 mx-auto gap-7">
				<div className="flex flex-col justify-center items-center">
					<p className="font-bold text-[5rem] tracking-widest dark:text-white">
						404
					</p>
					<p className="font-bold text-[2rem] uppercase dark:text-white">
						Page Not Found
					</p>
				</div>
				<div className="max-w-md">
					<LinkButton href="/" label="Back to home" />
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default NotFound;
