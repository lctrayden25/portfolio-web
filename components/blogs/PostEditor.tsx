"use client";

import FieldInput from "@/components/form/FieldInput";
import MarkdownEditor from "@/components/blogs/MarkdownEditor";
import DeletePostButton from "@/components/blogs/DeletePostButton";
import InputWrapper from "@/components/form/InputWrapper";
import SiteHeader from "@/components/layout/SiteHeader";
import { savePost } from "@/lib/backend/mutation/postActions";
import { PostStatus } from "@/lib/backend/type/enum";
import { blogsLink, blogsPageLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { Controller, useForm } from "react-hook-form";
import Select, { type StylesConfig } from "react-select";

const fieldClass =
	"dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

type TagOption = { value: string; label: string };

const selectStyles = {
	control: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#0e1016",
		border: "1px solid #27272a",
		borderRadius: 0,
		boxShadow: "none",
		minHeight: "48px",
	}),
	input: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
	}),
	menu: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#0e1016",
		border: "1px solid #27272a",
		borderRadius: 0,
	}),
	option: (
		baseStyles: Record<string, unknown>,
		state: { isFocused: boolean }
	) => ({
		...baseStyles,
		backgroundColor: state.isFocused ? "#18181b" : "#0e1016",
		color: "#f4f4f5",
	}),
	placeholder: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#71717a",
	}),
	multiValue: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#27272a",
		borderRadius: 0,
	}),
	multiValueLabel: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
	}),
	multiValueRemove: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#a1a1aa",
	}),
	singleValue: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
	}),
	indicatorSeparator: () => ({ display: "none" }),
	dropdownIndicator: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#a1a1aa",
	}),
};

type StatusOption = { value: PostStatus; label: string };

const statusOptions: StatusOption[] = [
	{ value: PostStatus.DRAFT, label: "Draft" },
	{ value: PostStatus.PUBLISHED, label: "Published" },
];

type PostValues = {
	title: string;
	status: PostStatus;
	tags: string[];
	content: string;
};

export default function PostEditor({
	post,
	tagOptions,
}: {
	post?: { slug: string; title: string; content: string; tags: string[]; status: PostStatus };
	tagOptions: string[];
}) {
	const router = useRouter();
	const [error, setError] = useState("");
	const [pending, setPending] = useState(false);
	const { register, handleSubmit, control } = useForm<PostValues>({
		defaultValues: {
			title: post?.title ?? "",
			status: post?.status ?? PostStatus.DRAFT,
			tags: post?.tags ?? [],
			content: post?.content ?? "",
		},
	});
	const options: TagOption[] = tagOptions.map((name) => ({ value: name, label: name }));

	async function onSubmit(values: PostValues) {
		setPending(true);
		setError("");
		const result = await savePost({
			slug: post?.slug,
			title: values.title,
			content: values.content,
			tags: values.tags,
			status: values.status,
		});
		if (result.error || !result.slug) {
			setError(result.error ?? "Could not save the post.");
			setPending(false);
			return;
		}
		router.push(`/portfolio/blogs/${result.slug}`);
	}

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={blogsLink.href}
				loggedIn
				links={blogsPageLinks}
			/>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[42rem]">
					<Link
						href={blogsLink.href}
						className="sticky top-20 z-10 mb-8 flex w-full items-center gap-2 bg-[#07080d] py-3 text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-100"
					>
						<AiOutlineArrowLeft size={16} aria-hidden />
						Back
					</Link>
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">Writing</p>
					<h2 className="py-4 text-zinc-100">{post ? "Edit post" : "New post"}</h2>
					<form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-8">
						<InputWrapper label="Title">
							<FieldInput className={fieldClass} {...register("title", { required: true })} />
						</InputWrapper>
						<InputWrapper label="Status">
							<Controller
								control={control}
								name="status"
								rules={{ required: true }}
								render={({ field }) => (
									<Select
										options={statusOptions}
										value={statusOptions.find((option) => option.value === field.value)}
										onChange={(selected: StatusOption | null) =>
											field.onChange(selected?.value ?? PostStatus.DRAFT)
										}
										isSearchable={false}
										placeholder=""
										styles={selectStyles as StylesConfig<StatusOption, false>}
									/>
								)}
							/>
						</InputWrapper>
						<InputWrapper label="Tags">
							<Controller
								control={control}
								name="tags"
								render={({ field }) => (
									<Select
										isMulti
										options={options}
										value={options.filter((option) => field.value.includes(option.value))}
										onChange={(selected: readonly TagOption[]) =>
											field.onChange(selected.map((option) => option.value))
										}
										placeholder=""
										styles={selectStyles as StylesConfig<TagOption, true>}
									/>
								)}
							/>
						</InputWrapper>
						<InputWrapper label="Content">
							<Controller
								control={control}
								name="content"
								rules={{ required: true }}
								render={({ field }) => (
									<MarkdownEditor value={field.value} onChange={field.onChange} />
								)}
							/>
						</InputWrapper>
						{error ? <p className="text-sm text-zinc-400">{error}</p> : null}
						<div className="flex min-w-0 items-start justify-between gap-x-6 gap-y-3">
							<button type="submit" disabled={pending} className={`${textButtonClass} shrink-0 text-[#8b7cff]`}>
								{pending ? "Saving" : "Save"}
							</button>
							{post ? <DeletePostButton slug={post.slug} /> : null}
						</div>
					</form>
				</div>
			</main>
		</div>
	);
}
