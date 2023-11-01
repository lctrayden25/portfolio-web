"use client";

import FieldInput from "@/components/form/FieldInput";
import { useApiDomain } from "@/helper/hook";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";
import { useForm } from "react-hook-form";

type ProjectInput = {
	name?: string;
	imageSrc?: string;
	tags?: string | string[];
	descriptions?: string | string[];
};

type InputWrapperProps = {
	label: string;
	children?: React.ReactNode;
};

const InputWrapper = ({ label, children }: InputWrapperProps) => {
	return (
		<div className="flex flex-col gap-2 w-full">
			<label>{label}</label>
			{children}
		</div>
	);
};

const CreateProjectForm = ({ isUpdate }: { isUpdate?: boolean }) => {
	const { domain } = useApiDomain();
	const router = useRouter();
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm();

	const onCreateFormSubmit = useCallback(
		async (data?: ProjectInput) => {
			try {
				const res = await fetch(`${domain}/api/project`, {
					method: "POST",
					cache: "no-store",
					body: JSON.stringify(data),
				});
				const resData = await res?.json();
				if (!resData?.errors) {
					router.push(`/profile`);
				}
			} catch (error) {
				console.log(error);
			}
		},
		[domain, router]
	);

	const onUpdateFormSubmit = useCallback(async (data: ProjectInput) => {
		alert("update");
	}, []);

	return (
		<div className="position flex flex-col p-5 max-w-5xl mx-auto h-screen items-center justify-center">
			<div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg max-w-3xl mx-auto ">
				<h2>{isUpdate ? "Update Project" : "Add New Project"}</h2>
				<form
					onSubmit={handleSubmit(
						isUpdate ? onUpdateFormSubmit : onCreateFormSubmit
					)}
					className="w-full flex flex-col gap-10"
				>
					<div className="flex flex-col gap-5 w-full items-center justify-center">
						<InputWrapper label="Name">
							<FieldInput type="text" {...register("name")} />
						</InputWrapper>

						<InputWrapper label="imageSrc">
							<FieldInput type="file" {...register("imageSrc")} />
						</InputWrapper>

						<InputWrapper label="tags">
							<FieldInput type="text" {...register("tags")} />
						</InputWrapper>

						<InputWrapper label="descriptions">
							<FieldInput type="text" {...register("descriptions")} />
						</InputWrapper>
					</div>
					<div className="flex items-end gap-5 justify-between">
						<button className="px-5 py-3">Submit</button>
						<Link
							href="/profile"
							className="text-red-700 hover:opacity-96 hover:underline"
						>
							Cancel
						</Link>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CreateProjectForm;
