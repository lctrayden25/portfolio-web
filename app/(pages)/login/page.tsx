"use client";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useApiDomain } from "@/helper/hook";
import { useDispatch, useSelector } from "react-redux";
import {
	loginFailure,
	loginStart,
	loginSuccess,
} from "@/redux/admin/adminSlice";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import LinkButton from "@/components/LinkButton";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
	const { currentUser, loading } = useSelector((state: any) => state.admin);
	const { theme } = useSelector((state: any) => state.theme);
	const dispatch = useDispatch();
	const [error, setError] = useState<boolean>(false);
	const [showPassword, setShowPassowrd] = useState<boolean>(false);

	console.log(theme);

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
					setError(true);
					return;
				}
				dispatch(loginSuccess(resData));
				setError(false);
				router.push(`/profile`);
			} catch (error) {
				console.log(error);
				dispatch(loginFailure());
			}
		},
		[dispatch, domain, router]
	);

	const handlePasswordShow = useCallback(() => {
		setShowPassowrd(!showPassword);
	}, [showPassword]);

	useEffect(() => {
		if (currentUser?._id) {
			router.push("/profile");
		}
	}, [currentUser?._id, router]);

	return (
		<AnimateWrapper>
			<div className="w-full h-screen p-5 relative flex items-center justify-center">
				<div className="flex flex-col items-center gap-5 max-w-xl shadow-lg rounded-lg p-5 w-full">
					<p className="text-slate-800 text-3xl font-semibold dark:text-white">
						Login to CMS
					</p>
					<form
						onSubmit={handleSubmit(onFormSubmit)}
						className="flex flex-col gap-5 w-full items-center justify-center"
					>
						<div className="w-full relative">
							<input
								type="text"
								className={`w-full p-3 rounded-lg ${
									error ? "border border-red-400" : ""
								}`}
								placeholder="Email"
								{...register("email", { required: true })}
							/>
						</div>
						<div className="w-full relative">
							<input
								type={showPassword ? "text" : "password"}
								className={`w-full p-3 rounded-lg ${
									error ? "border border-red-400" : ""
								}`}
								placeholder="Password"
								{...register("password", { required: true })}
							/>
							<div className="absolute top-4 right-5">
								<div className="flex items-center">
									{showPassword ? (
										<FaRegEye
											onClick={handlePasswordShow}
											size={20}
											className="hover:cursor-pointer"
										/>
									) : (
										<FaRegEyeSlash
											onClick={handlePasswordShow}
											size={20}
											className="hover:cursor-pointer"
										/>
									)}
								</div>
							</div>
						</div>
						<div className="flex items-center gap-5 w-full">
							<button className="p-3 w-full dark:shadow-sm" disabled={loading}>
								{loading ? "Loading..." : "Login"}
							</button>
							<LinkButton href="/" label={"Cancel"} variant="error" />
						</div>
					</form>
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default Login;
