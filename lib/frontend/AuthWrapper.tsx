"use client";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const router = useRouter();

	useEffect(() => {
		if (!currentUser?._id) {
			router.push("/");
			return;
		}
	}, [currentUser?._id, router]);

	return <>{children}</>;
};

export const withAuth = (WrappedComponent: React.FC) => {
	const authWrapper = (props: any) => {
		return (
			<AuthWrapper>
				<WrappedComponent {...props} />
			</AuthWrapper>
		);
	};

	return authWrapper;
};
