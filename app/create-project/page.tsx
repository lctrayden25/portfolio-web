"use client";

import FieldInput from "@/components/form/FieldInput";
import Link from "next/link";
import React, { InputHTMLAttributes } from "react";
import { FieldValue, FieldValues, useForm } from "react-hook-form";

type ProjectInput = {};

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

const CreateProject = () => {
	const { register, handleSubmit, watch } = useForm();

	const onFormSubmit = (data: ProjectInput) => {
		console.log(data);
	};

	return (
		<div className="position flex flex-col p-3 max-w-5xl mx-auto h-screen items-center justify-center">
			<div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg max-w-3xl mx-auto ">
				<h2>Add New Project</h2>
				<form
					onSubmit={handleSubmit(onFormSubmit)}
					className="w-full flex flex-col gap-10"
				>
					<div className="flex flex-col gap-5">
						<InputWrapper label="Name">
							<FieldInput type="text" {...register("name")} />
						</InputWrapper>

						<InputWrapper label="cover">
							<FieldInput type="file" {...register("cover")} />
						</InputWrapper>

						<InputWrapper label="tags">
							<FieldInput type="text" {...register("tags")} />
						</InputWrapper>

						<InputWrapper label="descriptions">
							<FieldInput type="text" {...register("descriptions")} />
						</InputWrapper>
					</div>
					<div className="flex items-end gap-5 justify-between">
						<button className="p-3">Submit</button>
						<Link
							href="/"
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

export default CreateProject;
