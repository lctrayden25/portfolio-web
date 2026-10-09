"use client";
import FieldInput from "@/components/form/FieldInput";
import InputWrapper from "@/components/form/InputWrapper";
import SiteHeader from "@/components/layout/SiteHeader";
import { cn } from "@/lib/frontend/helper";
import React, { useCallback } from "react";
import { useForm } from "react-hook-form";

type FormData = {
	search?: string;
};

const fieldClass =
	"dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100";

const BlogsPage = () => {
	const { handleSubmit, register } = useForm<FormData>();

	const onSearchSubmit = useCallback(async (formData: FormData) => {
		console.log(formData);
	}, []);

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref="/portfolio"
				currentHref="/portfolio/blogs"
				links={[
					{ href: "/portfolio", label: "Portfolio" },
					{ href: "/portfolio/blogs", label: "Blogs" },
					{ href: "/portfolio/dashboard/settings", label: "Settings" },
				]}
			/>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[1120px]">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Writing
					</p>
					<h2 className="py-4 text-zinc-100">Blogs</h2>
					<p className="max-w-xl text-zinc-400">Search posts.</p>
					<form
						onSubmit={handleSubmit(onSearchSubmit)}
						className="mt-10 flex max-w-xl flex-col gap-6"
					>
						<InputWrapper label="Search">
							<FieldInput
								type="search"
								className={cn(fieldClass)}
								placeholder="Search..."
								{...register("search")}
							/>
						</InputWrapper>
						<button
							type="submit"
							className={`${textButtonClass} self-start text-[#8b7cff]`}
						>
							Submit
						</button>
					</form>
				</div>
			</main>
		</div>
	);
};

export default BlogsPage;
