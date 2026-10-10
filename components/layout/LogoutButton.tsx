"use client";

import { logoutSuccess } from "@/redux/admin/adminSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";

const LogoutButton = ({ className }: { className?: string }) => {
	const router = useRouter();
	const dispatch = useDispatch();
	const [pending, setPending] = useState(false);

	const logout = async () => {
		setPending(true);
		try {
			await fetch("/api/auth/logout", { credentials: "include" });
			dispatch(logoutSuccess());
			router.push("/portfolio");
			router.refresh();
		} catch (error) {
			console.log(error);
		} finally {
			setPending(false);
		}
	};

	return (
		<button
			type="button"
			disabled={pending}
			onClick={logout}
			className={`rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] text-red-400 shadow-none hover:text-red-100 hover:underline disabled:opacity-40 ${className ?? ""}`}
		>
			{pending ? "Logging out" : "Logout"}
		</button>
	);
};

export default LogoutButton;
