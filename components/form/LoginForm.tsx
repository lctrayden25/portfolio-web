"use client";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
// import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";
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
import BackButton from "@/components/layout/BackButton";
import SiteHeader from "@/components/layout/SiteHeader";
import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";
import { loginLink, loginPageLinks, portfolioLink } from "@/lib/frontend/helper/navbarLinks";

const fieldClass =
	"dark-field rounded-none border-zinc-800 bg-[#0e1016] pr-12 text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] [color-scheme:dark]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const LoginForm = ({ hasToken }: { hasToken: boolean }) => {
	const { currentUser, loading } = useSelector((state: any) => state.admin);
	const dispatch = useDispatch();
	const [error, setError] = useState<boolean>(false);
	const [showPassword, setShowPassword] = useState<boolean>(false);

	const router = useRouter();
	const pending = useRef(false);
	// const { domain } = useApiDomain();
	const { register, handleSubmit } = useForm();

	const onFormSubmit = useCallback(
		async (data: any) => {
			pending.current = true;
			try {
				dispatch(loginStart());
				const res = await fetch(`/api/auth/login`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(data),
				});

				const resData = await res.json().catch(() => null);
				if (!res.ok || resData?.error || !resData) {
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
				setError(true);
			} finally {
				pending.current = false;
			}
		},
		[dispatch, router]
	);

	const handlePasswordShow = useCallback(() => {
		setShowPassword(!showPassword);
	}, [showPassword]);

	useEffect(() => {
		if (loading && !currentUser && !pending.current) {
			dispatch(loginFailure());
		}
	}, [currentUser, dispatch, loading]);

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
			<SiteHeader
				brandHref={portfolioLink.href}
				currentHref={loginLink.href}
				loggedIn={hasToken}
				links={loginPageLinks}
			/>
			<main className={sitePageMainClass}>
				<div className="mx-auto max-w-[50rem]">
					<BackButton href={portfolioLink.href} />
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
									endSlot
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
