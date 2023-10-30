"use client";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";
import { useForm } from "react-hook-form";

const Login = () => {
	const router = useRouter();
	const { register, handleSubmit, watch } = useForm();

	const onFormSubmit = useCallback(async (e: any) => {
		e.preventDefault();
	}, []);

	return (
		<div className="w-full h-screen p-3 relative flex items-center justify-center">
			<div className="flex flex-col items-center gap-5 max-w-xl shadow-lg rounded-lg p-10 w-full">
				<p className="text-slate-800 text-3xl font-semibold">Login to CMS</p>
				<form
					onSubmit={handleSubmit(onFormSubmit)}
					className="flex flex-col gap-5 w-full items-center justify-center"
				>
					<input
						type="text"
						className="w-full p-3 rounded-lg"
						placeholder="Email"
					/>
					<input
						type="password"
						className="w-full p-3 rounded-lg"
						placeholder="Password"
					/>
					<div className="flex items-center gap-5 w-full">
						<button className="p-3 w-full">Submit</button>
						<button className="p-3 w-full" onClick={() => router.replace("/")}>
							Cancel
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Login;
