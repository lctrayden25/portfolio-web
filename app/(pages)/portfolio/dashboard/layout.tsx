import AuthWrapper from "@/lib/frontend/AuthWrapper";
import { cookies } from "next/headers";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
	const hasToken = Boolean(cookies().get("token")?.value);

	return <AuthWrapper hasToken={hasToken}>{children}</AuthWrapper>;
};

export default DashboardLayout;
