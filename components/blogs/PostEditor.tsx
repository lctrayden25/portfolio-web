"use client";

import FieldInput from "@/components/form/FieldInput";
import FieldSelect, {
	type FieldSelectOption,
} from "@/components/form/FieldSelect";
import MarkdownEditor from "@/components/blogs/MarkdownEditor";
import DeletePostButton from "@/components/blogs/DeletePostButton";
import InputWrapper from "@/components/form/InputWrapper";
import BackButton from "@/components/layout/BackButton";
import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";
import { savePost } from "@/lib/backend/mutation/postActions";
import { PostStatus } from "@/lib/backend/type/enum";
import { blogsLink } from "@/lib/frontend/helper/navbarLinks";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const fieldClass =
	"dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

type TagOption = FieldSelectOption;
type StatusOption = FieldSelectOption<PostStatus>;

const statusOptions: StatusOption[] = [
	{ value: PostStatus.DRAFT, label: "Draft" },
	{ value: PostStatus.PUBLISHED, label: "Published" },
	{ value: PostStatus.PRIVATE, label: "Private" },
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
	post?: {
		slug: string;
		title: string;
		content: string;
		tags: string[];
		status: PostStatus;
	};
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
		<main className={sitePageMainClass}>
			<div className="mx-auto max-w-[50rem]">
				<BackButton href={blogsLink.href} />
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
								<FieldSelect
									options={statusOptions}
									value={statusOptions.find((option) => option.value === field.value)}
									onChange={(selected: StatusOption | null) =>
										field.onChange(selected?.value ?? PostStatus.DRAFT)
									}
									isSearchable={false}
								/>
							)}
						/>
					</InputWrapper>
					<InputWrapper label="Tags">
						<Controller
							control={control}
							name="tags"
							render={({ field }) => (
								<FieldSelect
									isMulti
									options={options}
									value={options.filter((option) => field.value.includes(option.value))}
									onChange={(selected: readonly TagOption[]) =>
										field.onChange(selected.map((option) => option.value))
									}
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
	);
}
