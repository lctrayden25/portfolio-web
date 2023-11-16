"use client";
import React from "react";
import AnimateWrapper from "../animation/AnimateWrapper";

type PageProps = {
	children: React.ReactNode;
};

const PageWrapper = ({ children }: PageProps) => {
	return (
		<AnimateWrapper>
			<div className="w-full min-h-screen p-5">
				<div className="flex flex-col gap-10 items-center justify-center max-w-3xl mx-auto">
					{children}
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default PageWrapper;
