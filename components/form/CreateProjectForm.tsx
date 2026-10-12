"use client";

import MarkdownEditor from "@/components/blogs/MarkdownEditor";
import FieldInput from "@/components/form/FieldInput";
// import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Image from "next/image";
import Select from "react-select";
import { ProjectStatus, projectStatus } from "@/utils/constant";
import dayjs from "dayjs";
import InputWrapper from "./InputWrapper";
import SiteHeader from "@/components/layout/SiteHeader";
import {
	createProjectLinks,
	dashboardLink,
} from "@/lib/frontend/helper/navbarLinks";

const fieldClass =
	"dark-field w-full min-w-0 max-w-full rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] [color-scheme:dark]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const selectStyles = {
	control: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#0e1016",
		border: "1px solid #27272a",
		borderRadius: 0,
		boxShadow: "none",
		minHeight: "48px",
	}),
	singleValue: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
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
	indicatorSeparator: () => ({ display: "none" }),
	dropdownIndicator: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#a1a1aa",
	}),
};

type TagOption = { value: string; label: string };

function tagNames(value: unknown) {
	const source = Array.isArray(value)
		? value
		: typeof value === "string"
			? value.split("\n")
			: [];
	const names: string[] = [];
	for (const item of source) {
		if (typeof item !== "string") continue;
		const name = item.trim();
		if (!name || names.includes(name)) continue;
		names.push(name);
	}
	return names;
}

function storedTags(value: unknown) {
	return tagNames(value).join("\n");
}

type ProjectInput = {
	name?: string;
	imageSrc?: string;
	tags?: string | string[];
	descriptions?: string | string[];
	status?: ProjectStatus;
	developedIn?: string;
	developedAt?: string;
	projectUrl?: string;
};


const CreateProjectForm = ({
	isUpdate,
	tagOptions,
}: {
	isUpdate?: boolean;
	tagOptions: string[];
}) => {
	const router = useRouter();
	// const { domain } = useApiDomain();
	const params = useParams();
	const projectId = params?.id as string;
	const [project, setProject] = useState<ProjectInput>();
	const [loading, setLoading] = useState<boolean>(false);

	const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
	const [imageFile, setImageFile] = useState<File>();
	const [progressPercent, setProgressPercent] = useState<number>(0);

	const {
		register,
		handleSubmit,
		watch,
		control,
		formState: { errors },
		reset,
	} = useForm({
		mode: "onBlur",
	});
	const projectUrl = watch("projectUrl");

	const getProject = useCallback(async () => {
		if (!projectId) return;
		setLoading(true);
		try {
			const res = await fetch(`/api/project/${projectId}`, {
				method: "GET",
				credentials: "include",
			});
			const data = await res?.json();
			if (data) {
				setProject(data);
				setLoading(false);
			}
		} catch (error) {
			console.log(error);
			setLoading(false);
		}
	}, [projectId]);

	const handleImageUpload = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>): void => {
			const file: File = e.target.files?.[0] as File;

			if (!file) {
				setImageFile(undefined);
				setImageUrl("");
				setProgressPercent(0);
				return;
			}

			setImageFile(file);
			setProgressPercent(0);
			const body = new FormData();
			body.append("file", file);
			const request = new XMLHttpRequest();
			request.open("POST", "/api/storage");
			request.withCredentials = true;
			request.upload.onprogress = (event) => {
				if (!event.lengthComputable) return;
				setProgressPercent(
					Math.round((event.loaded / event.total) * 100)
				);
			};
			request.onerror = () => {
				console.log("upload failure");
				setProgressPercent(0);
			};
			request.onload = () => {
				try {
					const data = JSON.parse(request.responseText) as {
						url?: string;
						error?: string;
					};
					if (request.status >= 200 && request.status < 300 && data.url) {
						setImageUrl(data.url);
						setProgressPercent(100);
						return;
					}
					console.log("upload failure: ", data.error);
					setProgressPercent(0);
				} catch (error) {
					console.log("upload failure: ", error);
					setProgressPercent(0);
				}
			};
			request.send(body);
		},
		[]
	);

	const handleImageRemove = useCallback(
		(e: React.MouseEvent<HTMLElement>): void => {
			const url = imageUrl || project?.imageSrc;
			if (!url && !imageFile?.name) return;

			fetch("/api/storage", {
				method: "DELETE",
				credentials: "include",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ name: imageFile?.name, url }),
			})
				.then(async (res) => {
					if (!res.ok) {
						console.log("delete failure: ", await res.json());
						return;
					}
					alert("Deleted from firebase");
					setImageFile(undefined);
					setImageUrl(undefined);
					setProgressPercent(0);
				})
				.catch((error: unknown) => {
					console.log("delete failure: ", error);
				});
		},
		[imageFile?.name, imageUrl, project?.imageSrc]
	);

	const onCreateFormSubmit = useCallback(
		async (data?: ProjectInput) => {
			try {
				const res = await fetch(`/api/project`, {
					method: "POST",
					cache: "no-store",
					credentials: "include",
					headers: {
						"Content-type": "application/json",
					},
					body: JSON.stringify({
						...data,
						imageSrc: imageUrl,
						tags: storedTags(data?.tags),
					}),
				});
				const resData = await res?.json();
				if (!resData?.errors) {
					router.push(`/portfolio/dashboard`);
				}
			} catch (error) {
				console.log(error);
			}
		},
		[imageUrl, router]
	);

	const onUpdateFormSubmit = useCallback(
		async (data: ProjectInput) => {
			try {
				console.log(data);
				const res = await fetch(`/api/project/${projectId}`, {
					method: "POST",
					credentials: "include",
					headers: {
						"Content-type": "application/json",
					},
					cache: "no-store",
					body: JSON.stringify({
						...data,
						imageSrc: imageUrl,
						tags: storedTags(data?.tags),
					}),
				});
				const resData = await res?.json();
				if (resData) {
					router.push(`/portfolio/dashboard`);
				}
			} catch (error) {
				console.log(error);
			}
		},
		[imageUrl, projectId, router]
	);

	const formDefaultValues = useMemo(() => {
		const {
			name,
			imageSrc,
			tags,
			descriptions,
			status,
			developedIn,
			developedAt,
			projectUrl,
		} = project ?? {};

		return {
			name,
			imageSrc,
			tags: tagNames(tags),
			descriptions,
			status,
			developedIn,
			developedAt: dayjs(developedAt).format("YYYY-MM-DD"),
			projectUrl,
			imageUrl: imageSrc,
		};
	}, [project]);

	useEffect(() => {
		if (!project) {
			getProject();
		}
	}, [getProject, project]);

	useEffect(() => {
		if (isUpdate && formDefaultValues) {
			setImageUrl(formDefaultValues?.imageSrc);
			reset(formDefaultValues, {
				keepDirtyValues: true,
			});
		}
	}, [formDefaultValues, isUpdate, loading, reset]);

	return (
		<div className="min-h-screen overflow-x-clip bg-[#07080d] text-zinc-100">
			<SiteHeader
				brandHref={dashboardLink.href}
				showLogout
				links={createProjectLinks}
			/>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto min-w-0 max-w-[720px] overflow-x-clip">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<h2 className="py-4 text-zinc-100">
						{isUpdate ? "Update project" : "New project"}
					</h2>
					{isUpdate && loading ? (
						<p className="mt-12 text-zinc-400">Loading project…</p>
					) : (
						<form
							onSubmit={handleSubmit(
								isUpdate ? onUpdateFormSubmit : onCreateFormSubmit
							)}
							className="mt-8 flex w-full min-w-0 flex-col gap-8"
						>
							<InputWrapper label="Status">
								<Controller
									control={control}
									name="status"
									render={({ field: { onChange, value } }) => {
										return (
											<Select
												onChange={(val: any) => onChange(val.value)}
												value={projectStatus?.find(
													(status) => status.value === value
												)}
												placeholder=""
												styles={selectStyles}
												options={projectStatus}
											/>
										);
									}}
								/>
							</InputWrapper>

							<InputWrapper label="Name">
								<FieldInput
									type="text"
									className={fieldClass}
									{...register("name")}
								/>
							</InputWrapper>

							<InputWrapper label="Images">
								<div className="flex flex-col gap-4">
									{imageUrl ? (
										<div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
											<Image
												src={imageUrl}
												alt=""
												fill
												sizes="(min-width: 768px) 720px, 100vw"
												className="object-cover"
											/>
										</div>
									) : null}
									<div className="flex w-full min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-center">
										<div className="w-full min-w-0 overflow-hidden sm:flex-1">
											<FieldInput
												type="file"
												className={`${fieldClass} file:mr-4 file:border-0 file:bg-transparent file:text-xs file:uppercase file:tracking-[0.18em] file:text-zinc-300`}
												{...register("imageSrc")}
												onChange={handleImageUpload}
											/>
										</div>
										<button
											type="button"
											className={`${textButtonClass} uppercase text-red-400 hover:text-red-100`}
											onClick={handleImageRemove}
											disabled={!imageFile && !imageUrl}
										>
											Remove
										</button>
									</div>
									<InputWrapper label="Image URL">
										<FieldInput
											type="text"
											className={fieldClass}
											{...register("imageUrl")}
										/>
									</InputWrapper>
								</div>
							</InputWrapper>
							{progressPercent > 0 && progressPercent <= 100 ? (
								<p
									className={`text-sm tracking-wide ${progressPercent < 100 ? "text-zinc-400" : "text-[#8b7cff]"
										}`}
								>
									{progressPercent < 100 ? "Uploading" : "Completed"}
									{` ${progressPercent}%`}
								</p>
							) : null}

							<InputWrapper label="Developed in">
								<FieldInput
									type="text"
									className={fieldClass}
									{...register("developedIn")}
								/>
							</InputWrapper>

							<InputWrapper label="Developed at">
								<FieldInput
									type="date"
									className={fieldClass}
									{...register("developedAt")}
								/>
							</InputWrapper>

							<InputWrapper label="Project URL">
								<FieldInput
									type="text"
									className={fieldClass}
									{...register("projectUrl")}
								/>
								{projectUrl ? (
									<Link
										href={projectUrl}
										className="break-all text-sm text-[#8b7cff]"
										target="_blank"
										referrerPolicy="no-referrer"
									>
										{projectUrl}
									</Link>
								) : null}
							</InputWrapper>

							<InputWrapper label="Tags">
								<Controller
									control={control}
									name="tags"
									render={({ field }) => {
										const selected = tagNames(field.value);
										const choices = [...tagOptions];
										for (const name of selected) {
											if (!choices.includes(name)) choices.push(name);
										}
										const options: TagOption[] = choices.map((name) => ({
											value: name,
											label: name,
										}));
										return (
											<Select
												isMulti
												options={options}
												value={options.filter((option) =>
													selected.includes(option.value)
												)}
												onChange={(next: readonly TagOption[]) =>
													field.onChange(next.map((option) => option.value))
												}
												placeholder=""
												styles={selectStyles}
											/>
										);
									}}
								/>
							</InputWrapper>

							<InputWrapper label="Descriptions">
								<Controller
									control={control}
									name="descriptions"
									render={({ field }) => (
										<MarkdownEditor
											value={typeof field.value === "string" ? field.value : ""}
											onChange={field.onChange}
										/>
									)}
								/>
							</InputWrapper>

							<div className="flex items-center justify-between">
								<button
									type="submit"
									className={`${textButtonClass} uppercase text-[#8b7cff]`}
									disabled={progressPercent > 0 && progressPercent < 100}
								>
									<span className="uppercase">{isUpdate ? "Update" : "Create"}</span>
								</button>
								<Link
									href="/portfolio/dashboard"
									className="text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-100"
								>
									Back
								</Link>
							</div>
						</form>
					)}
				</div>
			</main>
		</div>
	);
};

export default CreateProjectForm;
