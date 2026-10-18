"use client";

import FieldInput, { FieldTextarea } from "@/components/form/FieldInput";
import FieldSelect, {
	type FieldSelectOption,
} from "@/components/form/FieldSelect";
import InputWrapper from "@/components/form/InputWrapper";
import { refreshSkills } from "@/lib/backend/query/skillQuery";
import { loginSuccess } from "@/redux/admin/adminSlice";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

type AccountProfile = {
	_id: string;
	email: string;
	heading: string;
	subheading: string;
	description: string;
	jobTitle: string;
	skills: string[];
	image: string;
	github: string;
	linkedin: string;
	contactEmail: string;
};

const fieldClass =
	"dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] [color-scheme:dark]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

type PasswordForm = {
	currentPassword: string;
	newPassword: string;
	confirmPassword: string;
};

type FormStatus = {
	busy: "idle" | "save" | "upload";
	notice: { tone: "error" | "success"; text: string } | null;
};

const idleStatus: FormStatus = { busy: "idle", notice: null };

const emptyProfile: AccountProfile = {
	_id: "",
	email: "",
	heading: "",
	subheading: "",
	description: "",
	image: "",
	jobTitle: "",
	skills: [],
	github: "",
	linkedin: "",
	contactEmail: "",
};

const Account = ({ tagOptions }: { tagOptions: string[] }) => {
	const dispatch = useDispatch();
	const { currentUser } = useSelector((state: any) => state.admin);
	const currentUserRef = useRef(currentUser);
	currentUserRef.current = currentUser;
	const [profileStatus, setProfileStatus] = useState<FormStatus>(idleStatus);
	const [passwordStatus, setPasswordStatus] = useState<FormStatus>(idleStatus);
	const {
		register: registerProfile,
		handleSubmit: submitProfile,
		reset: resetProfile,
		setValue: setProfileValue,
		control,
		watch,
	} = useForm<AccountProfile>({ defaultValues: emptyProfile });
	const {
		register: registerPassword,
		handleSubmit: submitPassword,
		reset: resetPassword,
	} = useForm<PasswordForm>({
		defaultValues: {
			currentPassword: "",
			newPassword: "",
			confirmPassword: "",
		},
	});
	const image = watch("image");
	const email = watch("email");

	useEffect(() => {
		let ignore = false;
		const load = async () => {
			try {
				const res = await fetch("/api/auth/me", { credentials: "include" });
				const data = await res.json();
				if (!res.ok || !data?._id || ignore) return;
				const next = {
					_id: data._id,
					email: data.email ?? "",
					heading: data.heading ?? "",
					subheading: data.subheading ?? "",
					description: data.description ?? "",
					jobTitle: data.jobTitle ?? "",
					skills: Array.isArray(data.skills) ? data.skills : [],
					image: data.image ?? "",
					github: data.github ?? "",
					linkedin: data.linkedin ?? "",
					contactEmail: data.contactEmail ?? "",
				};

				resetProfile(next);
				dispatch(loginSuccess({ ...currentUserRef.current, ...next }));
			} catch (error) {
				console.log(error);
			}
		};
		load();
		return () => {
			ignore = true;
		};
	}, [dispatch, resetProfile]);

	const clearProfileNotice = () => {
		setProfileStatus((current) =>
			current.notice ? { ...current, notice: null } : current
		);
	};

	const uploadImage = useCallback(async (file: File | undefined) => {
		if (!file) return;
		setProfileStatus({ busy: "upload", notice: null });
		try {
			const body = new FormData();
			body.set("file", file);
			const res = await fetch("/api/storage", {
				method: "POST",
				credentials: "include",
				body,
			});
			const data = await res.json();
			if (!res.ok || !data?.url) {
				setProfileStatus({
					busy: "idle",
					notice: {
						tone: "error",
						text: data?.error ?? "Could not upload image",
					},
				});
				return;
			}
			setProfileValue("image", data.url);
			setProfileStatus(idleStatus);
		} catch (error) {
			console.log(error);
			setProfileStatus({
				busy: "idle",
				notice: { tone: "error", text: "Could not upload image" },
			});
		}
	}, [setProfileValue]);

	const saveProfile = useCallback(
		async (form: AccountProfile) => {
			setProfileStatus({ busy: "save", notice: null });
			try {
				const res = await fetch("/api/auth/me", {
					method: "PATCH",
					credentials: "include",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						heading: form.heading,
						subheading: form.subheading,
						description: form.description,
						image: form.image,
						jobTitle: form.jobTitle,
						skills: form.skills,
						github: form.github,
						linkedin: form.linkedin,
						contactEmail: form.contactEmail,
					}),
				});
				const data = await res.json();
				if (!res.ok) {
					setProfileStatus({
						busy: "idle",
						notice: {
							tone: "error",
							text: data?.error ?? "Could not save account",
						},
					});
					return;
				}
				resetProfile({
					_id: data._id,
					email: data.email ?? "",
					heading: data.heading ?? "",
					subheading: data.subheading ?? "",
					description: data.description ?? "",
					image: data.image ?? "",
					jobTitle: data.jobTitle ?? "",
					skills: Array.isArray(data.skills) ? data.skills : [],
					github: data.github ?? "",
					linkedin: data.linkedin ?? "",
					contactEmail: data.contactEmail ?? "",
				});
				dispatch(loginSuccess({ ...currentUserRef.current, ...data }));
				await refreshSkills()
				setProfileStatus({
					busy: "idle",
					notice: { tone: "success", text: "Profile saved." },
				});
			} catch (error) {
				console.log(error);
				setProfileStatus({
					busy: "idle",
					notice: { tone: "error", text: "Could not save account" },
				});
			}
		},
		[dispatch, resetProfile]
	);

	const savePassword = useCallback(
		async (form: PasswordForm) => {
			if (form.newPassword !== form.confirmPassword) {
				setPasswordStatus({
					busy: "idle",
					notice: { tone: "error", text: "Those passwords don't match." },
				});
				return;
			}
			setPasswordStatus({ busy: "save", notice: null });
			try {
				const res = await fetch("/api/auth/password", {
					method: "PATCH",
					credentials: "include",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						currentPassword: form.currentPassword,
						newPassword: form.newPassword,
					}),
				});
				const data = await res.json();
				if (!res.ok) {
					setPasswordStatus({
						busy: "idle",
						notice: {
							tone: "error",
							text: data?.error ?? "Could not update password",
						},
					});
					return;
				}
				resetPassword();
				setPasswordStatus({
					busy: "idle",
					notice: { tone: "success", text: "Password updated." },
				});
			} catch (error) {
				console.log(error);
				setPasswordStatus({
					busy: "idle",
					notice: { tone: "error", text: "Could not update password" },
				});
			}
		},
		[resetPassword]
	);

	const clearPasswordNotice = () => {
		setPasswordStatus((current) =>
			current.notice ? { ...current, notice: null } : current
		);
	};

	return (
		<section className="min-w-0 max-w-3xl flex-1">
			<h3 className="text-xl font-medium tracking-normal text-zinc-100">
				Account
			</h3>
			<p className="mt-3 text-zinc-400">
				The profile and password for this dashboard.
			</p>

			<form
				onSubmit={submitProfile(saveProfile)}
				className="mt-8 flex flex-col gap-8"
			>
				<input type="hidden" {...registerProfile("_id")} />
				<input type="hidden" {...registerProfile("email")} />
				<input type="hidden" {...registerProfile("image")} />
				<dl className="border-t border-zinc-800">
					<div className="flex flex-col gap-2 border-b border-zinc-800 py-6 sm:flex-row sm:items-baseline sm:justify-between">
						<dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">
							Email
						</dt>
						<dd className="break-all text-zinc-100">
							{email || currentUser?.email || "No email for this session."}
						</dd>
					</div>
				</dl>
				<InputWrapper label="Job Title">
					<FieldInput
						type="text"
						className={fieldClass}
						maxLength={80}
						{...registerProfile("jobTitle", { onChange: clearProfileNotice })}
					/>
				</InputWrapper>
				<InputWrapper label="Skills">
					<Controller
						control={control}
						name="skills"
						render={({ field }) => {
							const selected = field.value ?? [];
							const names = [...tagOptions];
							for (const name of selected) {
								if (!names.includes(name)) names.push(name);
							}
							const options: FieldSelectOption[] = names.map((name) => ({
								value: name,
								label: name,
							}));
							return (
								<FieldSelect
									isMulti
									options={options}
									value={selected}
									onChange={(next: readonly FieldSelectOption[]) => {
										clearProfileNotice();
										field.onChange(next.map((option) => option.value));
									}}
									isDisabled={profileStatus.busy !== "idle"}
								/>
							);
						}}
					/>
				</InputWrapper>

				<InputWrapper label="Heading">
					<FieldInput
						type="text"
						className={fieldClass}
						maxLength={80}
						{...registerProfile("heading", { onChange: clearProfileNotice })}
					/>
				</InputWrapper>
				<InputWrapper label="Subheading">
					<FieldInput
						type="text"
						className={fieldClass}
						maxLength={140}
						{...registerProfile("subheading", { onChange: clearProfileNotice })}
					/>
				</InputWrapper>
				<InputWrapper label="Description">
					<FieldTextarea
						className={fieldClass}
						rows={5}
						maxLength={600}
						{...registerProfile("description", { onChange: clearProfileNotice })}
					/>
				</InputWrapper>
				<InputWrapper label="Profile image">
					<div className="flex flex-col gap-4">
						{image ? (
							<div className="relative h-28 w-28 overflow-hidden bg-zinc-900">
								<Image
									src={image}
									alt=""
									fill
									sizes="112px"
									className="object-cover"
								/>
							</div>
						) : null}
						<div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
							<FieldInput
								type="file"
								accept="image/*"
								className={`${fieldClass} min-w-0 max-w-full file:mr-4 file:border-0 file:bg-transparent file:text-xs file:uppercase file:tracking-[0.18em] file:text-zinc-300 sm:flex-1`}
								onChange={(event) => uploadImage(event.target.files?.[0])}
							/>
							{image ? (
								<button
									type="button"
									className={`${textButtonClass} text-red-400 hover:text-red-100`}
									onClick={() => {
										setProfileValue("image", "");
										clearProfileNotice();
									}}
									disabled={profileStatus.busy !== "idle"}
								>
									Remove
								</button>
							) : null}
						</div>
						{profileStatus.busy === "upload" ? (
							<p className="text-sm text-zinc-400">Uploading</p>
						) : null}
					</div>
				</InputWrapper>

				<div className="border-t border-zinc-800 pt-8">
					<h4 className="text-lg font-medium tracking-normal text-zinc-100">
						Contact
					</h4>
					<p className="mt-2 text-sm text-zinc-400">
						Public links and the email shown on the portfolio.
					</p>
					<div className="mt-6 flex flex-col gap-8">
						<InputWrapper label="Github">
							<FieldInput
								type="text"
								className={fieldClass}
								maxLength={140}
								placeholder="https://github.com/username"
								{...registerProfile("github", {
									onChange: clearProfileNotice,
								})}
							/>
						</InputWrapper>
						<InputWrapper label="Linkedin">
							<FieldInput
								type="text"
								className={fieldClass}
								maxLength={140}
								placeholder="https://linkedin.com/in/username"
								{...registerProfile("linkedin", {
									onChange: clearProfileNotice,
								})}
							/>
						</InputWrapper>
						<InputWrapper label="Contact email">
							<FieldInput
								type="email"
								className={fieldClass}
								maxLength={140}
								placeholder="hello@example.com"
								{...registerProfile("contactEmail", {
									onChange: clearProfileNotice,
								})}
							/>
						</InputWrapper>
					</div>
				</div>

				{profileStatus.notice ? (
					<p
						className={`text-sm ${profileStatus.notice.tone === "success" ? "text-[#8b7cff]" : "text-zinc-400"}`}
					>
						{profileStatus.notice.text}
					</p>
				) : null}
				<button
					type="submit"
					className={`${textButtonClass} self-start text-[#8b7cff]`}
					disabled={profileStatus.busy !== "idle"}
				>
					{profileStatus.busy === "save" ? "Saving" : "Save"}
				</button>
			</form>

			<form
				onSubmit={submitPassword(savePassword)}
				className="mt-16 flex flex-col gap-8 border-t border-zinc-800 pt-16"
			>
				<div>
					<h3 className="text-xl font-medium tracking-normal text-zinc-100">
						Password
					</h3>
					<p className="mt-3 text-zinc-400">
						Enter the current password, then choose a new one.
					</p>
				</div>
				<InputWrapper label="Current password">
					<FieldInput
						type="password"
						className={fieldClass}
						autoComplete="current-password"
						{...registerPassword("currentPassword", {
							onChange: clearPasswordNotice,
						})}
					/>
				</InputWrapper>
				<InputWrapper label="New password">
					<FieldInput
						type="password"
						className={fieldClass}
						autoComplete="new-password"
						{...registerPassword("newPassword", {
							onChange: clearPasswordNotice,
						})}
					/>
				</InputWrapper>
				<InputWrapper label="Confirm password">
					<FieldInput
						type="password"
						className={fieldClass}
						autoComplete="new-password"
						{...registerPassword("confirmPassword", {
							onChange: clearPasswordNotice,
						})}
					/>
				</InputWrapper>
				{passwordStatus.notice ? (
					<p
						className={`text-sm ${passwordStatus.notice.tone === "success" ? "text-[#8b7cff]" : "text-zinc-400"}`}
					>
						{passwordStatus.notice.text}
					</p>
				) : null}
				<button
					type="submit"
					className={`${textButtonClass} self-start text-[#8b7cff]`}
					disabled={passwordStatus.busy !== "idle"}
				>
					{passwordStatus.busy === "save" ? "Updating" : "Reset password"}
				</button>
			</form>
		</section>
	);
};

export default Account;
