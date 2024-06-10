"use client";

import FieldInput from "@/components/form/FieldInput";
import { useApiDomain } from "@/helper/hook";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Image from "next/image";
import Select from "react-select";
import { storage } from "@/firebase/page";
import {
	ref,
	getDownloadURL,
	uploadBytesResumable,
	deleteObject,
} from "firebase/storage";
import { ProjectStatus, projectStatus } from "@/utils/constant";
import Spinner from "../animation/Spinner";
import dayjs from "dayjs";
import { MdDeleteForever } from "react-icons/md";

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

type InputWrapperProps = {
	label: string;
	children?: React.ReactNode;
};

const InputWrapper = ({ label, children }: InputWrapperProps) => {
	return (
		<div className="flex flex-col gap-2 w-full">
			<label className="dark:text-white">{label}</label>
			{children}
		</div>
	);
};

const CreateProjectForm = ({ isUpdate }: { isUpdate?: boolean }) => {
	const router = useRouter();
	const { domain } = useApiDomain();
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
		getValues,
		formState: { errors },
		reset,
	} = useForm({
		mode: "onBlur",
	});

	const getProject = useCallback(async () => {
		if (!projectId) return;
		setLoading(true);
		try {
			const res = await fetch(`${domain}/api/project/${projectId}`, {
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
	}, [domain, projectId]);

	const handleImageUpload = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>): void => {
			const file: File = e.target.files?.[0] as File;

			if (!file) {
				setImageFile(undefined);
				setImageUrl("");
				return;
			}

			setImageFile(file);
			const storageRef = ref(storage, `images/${file.name}`);
			const uploadTask = uploadBytesResumable(storageRef, file);

			uploadTask.on(
				"state_changed",
				(snapshot) => {
					const progress = Math.round(
						(snapshot.bytesTransferred / snapshot.totalBytes) * 100
					);
					setProgressPercent(progress);
				},
				(error) => {
					console.log("upload failure: ", error);
				},
				() => {
					getDownloadURL(uploadTask.snapshot.ref).then((downloadUrl) => {
						setImageUrl(downloadUrl);
					});
				}
			);
		},
		[]
	);

	const handleImageRemove = useCallback(
		(e: React.MouseEvent<HTMLElement>): void => {
			if (!project?.imageSrc && !imageFile?.name) return;

			const httpsReference = ref(storage, project?.imageSrc);

			const deserfRef = ref(
				storage,
				`images/${imageFile?.name ?? httpsReference?.name}`
			);

			deleteObject(deserfRef)
				.then(() => {
					alert("Deleted from firebase");
					setImageFile(undefined);
					setImageUrl(undefined);
				})
				.catch((error: any) => {
					console.log("delete failure: ", error);
				});
		},
		[imageFile?.name, project?.imageSrc]
	);

	const onCreateFormSubmit = useCallback(
		async (data?: ProjectInput) => {
			try {
				const res = await fetch(`${domain}/api/project`, {
					method: "POST",
					cache: "no-store",
					credentials: "include",
					headers: {
						"Content-type": "application/json",
					},
					body: JSON.stringify({ ...data, imageSrc: imageUrl }),
				});
				const resData = await res?.json();
				if (!resData?.errors) {
					router.push(`/portfolio/dashboard`);
				}
			} catch (error) {
				console.log(error);
			}
		},
		[domain, imageUrl, router]
	);

	const onUpdateFormSubmit = useCallback(
		async (data: ProjectInput) => {
			try {
				console.log(data);
				const res = await fetch(`${domain}/api/project/${projectId}`, {
					method: "POST",
					credentials: "include",
					headers: {
						"Content-type": "application/json",
					},
					cache: "no-store",
					body: JSON.stringify({ ...data, imageSrc: imageUrl }),
				});
				const resData = await res?.json();
				if (resData) {
					router.push(`/portfolio/dashboard`);
				}
			} catch (error) {
				console.log(error);
			}
		},
		[domain, imageUrl, projectId, router]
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
			tags,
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
		<div className="position flex flex-col p-5 max-w-5xl mx-auto min-h-screen items-center justify-center">
			<div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg max-w-3xl mx-auto min-h-screen">
				<div className="flex flex-row items-center gap-4 dark:text-white">
					<h2>{isUpdate ? "Update Project" : "New Project"}</h2>
				</div>
				{isUpdate && loading ? (
					<Spinner />
				) : (
					<form
						onSubmit={handleSubmit(
							isUpdate ? onUpdateFormSubmit : onCreateFormSubmit
						)}
						className="w-full flex flex-col gap-10"
					>
						<div className="flex flex-col gap-5 w-full items-center justify-cente">
							<InputWrapper label="Status">
								<Controller
									control={control}
									name="status"
									render={({ field: { onChange, value, name, ref } }) => {
										return (
											<Select
												onChange={(val: any) => onChange(val.value)}
												value={projectStatus?.find(
													(status) => status.value === value
												)}
												placeholder=""
												styles={{
													control: (baseStyles, state) => ({
														...baseStyles,
														border: "none",
														height: "50px",
														padding: 3,
														borderRadius: "5px",
													}),
												}}
												options={projectStatus}
											/>
										);
									}}
								/>
							</InputWrapper>

							<InputWrapper label="Name">
								<FieldInput type="text" {...register("name")} />
							</InputWrapper>

							<div className="flex flex-col w-full gap-3">
								<InputWrapper label="Images">
									<div className="flex flex-col gap-3">
										{imageUrl && (
											<Image
												src={imageUrl}
												alt="Project Cover"
												height={500}
												width={500}
											/>
										)}
										<div className="flex flex-col gap-2">
											<div className="flex flex-row items-center gap-2">
												<FieldInput
													type="file"
													{...register("imageSrc")}
													onChange={handleImageUpload}
												/>
												<button
													type="button"
													className="flex items-center text-sm bg-red-500 rounded-md text-white disabled:bg-slate-400 disabled:cursor-not-allowed dark:shadow-sm"
													onClick={handleImageRemove}
													disabled={!imageFile && !imageUrl}
												>
													<MdDeleteForever />
													remove
												</button>
											</div>

											<InputWrapper label="Image URL">
												<FieldInput type="text" {...register("imageUrl")} />
											</InputWrapper>
										</div>
									</div>
								</InputWrapper>
								{progressPercent > 0 && progressPercent <= 100 && (
									<p
										className={`${
											progressPercent < 100
												? `text-slate-600`
												: `text-green-600`
										} font-semibold`}
									>{`${
										progressPercent < 100 ? `Uploading` : `Completed`
									}...${progressPercent}%`}</p>
								)}
							</div>

							<InputWrapper label="Developed In (company name)">
								<FieldInput type="text" {...register("developedIn")} />
							</InputWrapper>

							<InputWrapper label="Developed At">
								<FieldInput type="date" {...register("developedAt")} />
							</InputWrapper>

							<InputWrapper label="Project Url">
								<FieldInput type="text" {...register("projectUrl")} />
								{getValues("projectUrl") && (
									<Link
										href={getValues("projectUrl")}
										className="text-blue-400 p-1 underline hover:text-blue-800"
										target="_blank"
										referrerPolicy="no-referrer"
									>
										{getValues("projectUrl")}
									</Link>
								)}
							</InputWrapper>

							<InputWrapper label="Tags">
								<textarea
									{...register("tags")}
									className="rounded-lg p-3"
									rows={5}
								/>
							</InputWrapper>

							<InputWrapper label="Descriptions">
								<textarea
									{...register("descriptions")}
									className="rounded-lg p-3"
									rows={5}
								/>
							</InputWrapper>
							{/* <ReactEditor /> */}
						</div>
						<div className="flex items-end gap-5 justify-between">
							<button
								type="submit"
								className="px-5 py-3 bg-gradient-to-r from-[#5651e5] to-[#709dff] text-white  disabled:from-[#94A3B8] disabled:to-[#94A3B8] disabled:cursor-not-allowed dark:shadow-sm"
								disabled={progressPercent > 0 && progressPercent < 100}
							>
								{isUpdate ? "Update" : "Create"}
							</button>
							<Link
								href="/portfolio/dashboard"
								className="text-red-700 hover:opacity-96 hover:underline"
							>
								Back
							</Link>
						</div>
					</form>
				)}
			</div>
		</div>
	);
};

export default CreateProjectForm;
