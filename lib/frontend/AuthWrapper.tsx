"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AuthWrapper = ({
	children,
	hasToken,
}: {
	children: React.ReactNode;
	hasToken: boolean;
}) => {
	const router = useRouter();

	useEffect(() => {
		if (!hasToken) {
			router.replace("/portfolio/login");
		}
	}, [hasToken, router]);

	if (!hasToken) return null;

	return <>{children}</>;
};

export default AuthWrapper;
