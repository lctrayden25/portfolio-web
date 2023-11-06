"use client";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import Link from "next/link";
import React from "react";

const Firebase = () => {
	return (
		<AnimateWrapper>
			<div className="w-full min-h-screen p-5">
				<div className="flex flex-col w-full">
					<div className="flex gap-5 items-center">
						<Link href={"/profile"} className="uppercase underline">
							Back
						</Link>
						<p className="text-xl font-semibold">Firebase Storage</p>
					</div>
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default withAuth(Firebase);
