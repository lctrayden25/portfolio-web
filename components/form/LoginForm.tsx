"use client";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
import { useDispatch, useSelector } from "react-redux";
import {
	loginFailure,
	loginStart,
	loginSuccess,
	logoutSuccess,
} from "@/redux/admin/adminSlice";
import Link from "next/link";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { cn } from "@/lib/frontend/helper";
import FieldInput from "@/components/form/FieldInput";
import InputWrapper from "@/components/form/InputWrapper";

const fieldClass =
	"rounded-none border-zinc-800 bg-[#0e1016] pr-12 text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const LoginForm = ({ hasToken }: { hasToken: boolean }) => {
	const { currentUser, loading } = useSelector((state: any) => state.admin);
	const dispatch = useDispatch();
	const [error, setError] = useState<boolean>(false);
	const [showPassword, setShowPassword] = useState<boolean>(false);

	const router = useRouter();
	const { domain } = useApiDomain();
	const { register, handleSubmit } = useForm();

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
				router.push(`/portfolio/dashboard`);
			} catch (error) {
				console.log(error);
				dispatch(loginFailure());
			}
		},
		[dispatch, domain, router]
	);

	const handlePasswordShow = useCallback(() => {
		setShowPassword(!showPassword);
	}, [showPassword]);

	useEffect(() => {
		if (!hasToken) {
			if (currentUser?._id) {
				dispatch(logoutSuccess());
			}
			return;
		}
		if (currentUser?._id) {
			router.push("/portfolio/dashboard");
		}
	}, [currentUser?._id, dispatch, hasToken, router]);

	return (
		<div className="min-h-screen bg-[#07080d] text-zinc-100">
			<header className="border-b border-zinc-800 bg-[#07080d]">
				<div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-5">
					<Link
						href="/portfolio"
						className="text-sm tracking-[0.2em] text-zinc-100"
					>
						Rayden Li
					</Link>
					<Link
						href="/portfolio"
						className="text-sm uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-[#8b7cff]"
					>
						Portfolio
					</Link>
				</div>
			</header>
			<main className="px-5 py-16 md:py-24">
				<div className="mx-auto max-w-[720px]">
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Dashboard
					</p>
					<h2 className="py-4 text-zinc-100">Login</h2>
					<form
						onSubmit={handleSubmit(onFormSubmit)}
						className="mt-8 flex w-full flex-col gap-8"
					>
						<InputWrapper label="Email">
							<FieldInput
								type="text"
								className={cn(fieldClass, error && "border-zinc-400")}
								placeholder="Email"
								{...register("email", { required: true })}
							/>
						</InputWrapper>
						<InputWrapper label="Password">
							<div className="relative">
								<FieldInput
									type={showPassword ? "text" : "password"}
									className={cn(fieldClass, error && "border-zinc-400")}
									placeholder="Password"
									{...register("password", { required: true })}
								/>
								<button
									type="button"
									onClick={handlePasswordShow}
									aria-label={showPassword ? "Hide password" : "Show password"}
									className="absolute right-3 top-1/2 -translate-y-1/2 rounded-none bg-transparent bg-none p-0 text-zinc-400 shadow-none hover:text-zinc-100 hover:opacity-100"
								>
									{showPassword ? (
										<FaRegEye size={18} />
									) : (
										<FaRegEyeSlash size={18} />
									)}
								</button>
							</div>
						</InputWrapper>
						{error ? (
							<p className="text-sm text-zinc-400">
								Those details don&apos;t match.
							</p>
						) : null}
						<div className="flex items-center justify-between">
							<button
								className={`${textButtonClass} text-[#8b7cff]`}
								disabled={loading}
							>
								{loading ? "Loading" : "Login"}
							</button>
							<Link
								href="/portfolio"
								className="text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-zinc-100"
							>
								Cancel
							</Link>
						</div>
					</form>
				</div>
			</main>
		</div>
	);
};

export default LoginForm;
