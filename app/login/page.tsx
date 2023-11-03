"use client";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useApiDomain } from "@/helper/hook";
import { useDispatch, useSelector } from "react-redux";
import {
	loginFailure,
	loginStart,
	loginSuccess,
} from "@/redux/admin/adminSlice";
import AnimateWrapper from "@/components/animation/AnimateWrapper";

const Login = () => {
	const { currentUser, loading } = useSelector((state: any) => state.admin);
	const dispatch = useDispatch();

	const router = useRouter();
	const { domain } = useApiDomain();
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm();

	const onFormSubmit = useCallback(
		async (data: any) => {
			try {
				dispatch(loginStart());
				const res = await fetch(`${domain}/api/auth/login`, {
					method: "POST",
					credentials: "include",
					body: JSON.stringify(data),
				});

				const resData = await res?.json();
				if (resData?.error || !resData) {
					dispatch(loginFailure());
					return;
				}
				dispatch(loginSuccess(resData));
				router.push(`/profile`);
			} catch (error) {
				console.log(error);
				dispatch(loginFailure());
			}
		},
		[dispatch, domain, router]
	);

	useEffect(() => {
		if (currentUser?._id) {
			router.push("/profile");
		}
	}, [currentUser?._id, router]);

	return (
		<AnimateWrapper>
			<div className="w-full h-screen p-5 relative flex items-center justify-center">
				<div className="flex flex-col items-center gap-5 max-w-xl shadow-lg rounded-lg p-5 w-full">
					<p className="text-slate-800 text-3xl font-semibold">Login to CMS</p>
					<form
						onSubmit={handleSubmit(onFormSubmit)}
						className="flex flex-col gap-5 w-full items-center justify-center"
					>
						<input
							type="text"
							className="w-full p-3 rounded-lg"
							placeholder="Email"
							{...register("email", { required: true })}
						/>
						<input
							type="password"
							className="w-full p-3 rounded-lg"
							placeholder="Password"
							{...register("password", { required: true })}
						/>
						<div className="flex items-center gap-5 w-full">
							<button className="p-3 w-full" disabled={loading}>
								Login
							</button>
							<Link
								href="/"
								className="w-full text-center shadow-xl p-3 shadow-gray-400 rounded-xl uppercase bg-gradient-to-r from-[red] to-[#dd7575] text-white"
							>
								Cancel
							</Link>
						</div>
					</form>
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default Login;
