"use client";

import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";

type ProjectInput = {};

const CreateProject = () => {
	const { register, handleSubmit, watch } = useForm();

	const onFormSubmit = (data: ProjectInput) => {
		console.log(data);
	};

	return (
		<div className="position flex flex-col p-3 max-w-5xl mx-auto h-screen items-center justify-center">
			<div className="flex flex-col gap-5">
				<h2>Add New Project</h2>
				<form
					onSubmit={handleSubmit(onFormSubmit)}
				>
					<div className="flex flex-col gap-5">ss</div>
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
