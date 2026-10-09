"use client";

import { loginSuccess } from "@/redux/admin/adminSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const AuthWrapper = ({
	children,
	hasToken,
}: {
	children: React.ReactNode;
	hasToken: boolean;
}) => {
	const router = useRouter();
	const dispatch = useDispatch();
	const rehydrated = useSelector((state: any) => state._persist?.rehydrated);
	const currentUser = useSelector((state: any) => state.admin?.currentUser);

	useEffect(() => {
		if (!hasToken) {
			router.replace("/portfolio/login");
		}
	}, [hasToken, router]);

	useEffect(() => {
		if (!hasToken || !rehydrated || currentUser?._id) return;

		let ignore = false;
		const loadUser = async () => {
			try {
				const res = await fetch("/api/auth/me", { credentials: "include" });
				const data = await res.json();
				if (!ignore && res.ok && data?._id) {
					dispatch(loginSuccess(data));
				}
			} catch (error) {
				console.log(error);
			}
		};

		loadUser();
		return () => {
			ignore = true;
		};
	}, [currentUser?._id, dispatch, hasToken, rehydrated]);

	if (!hasToken) return null;

	return <>{children}</>;
};

export default AuthWrapper;
