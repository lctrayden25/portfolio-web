"use client";
import CustomButton from "@/components/CustomButton";
import FieldInput from "@/components/form/FieldInput";
import React, { useCallback } from "react";
import { useForm } from "react-hook-form";

type FormData = {
	search?: String;
};

const PostIndex = () => {
	const { handleSubmit, register } = useForm();

	const onCreatePostSubmit = useCallback(async (formData: FormData) => {
		console.log(formData);
	}, []);

	return (
		<div className="dark:text-white h-full min-h-screen w-full p-3">
			<div className="p-3 w-full h-full shadow-xl rounded-xl">
				<div className="p-3">
					<form onSubmit={handleSubmit(onCreatePostSubmit)}>
						<div className="grid grid-cols-5 gap-5">
							<div className="col-span-4">
								<FieldInput
									type="text"
									{...register("search")}
									placeholder="Search..."
								/>
							</div>
							<div className="col-span-1">
								<CustomButton label="Submit" type="submit" />
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default PostIndex;
