import AuthWrapper from "@/lib/frontend/AuthWrapper";
import ReduxProvider from "@/provider/ReduxProvider";
import { cookies } from "next/headers";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
	const hasToken = Boolean(cookies().get("token")?.value);

	return (
		<ReduxProvider>
			<AuthWrapper hasToken={hasToken}>{children}</AuthWrapper>
		</ReduxProvider>
	);
};

export default DashboardLayout;
