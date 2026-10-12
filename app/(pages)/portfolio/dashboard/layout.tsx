import AuthWrapper from "@/provider/AuthWrapper";
import ReduxProvider from "@/provider/ReduxProvider";
import { cookies } from "next/headers";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	const hasToken = Boolean((await cookies()).get("token")?.value);

	return (
		<ReduxProvider>
			<AuthWrapper hasToken={hasToken}>{children}</AuthWrapper>
		</ReduxProvider>
	);
};

export default DashboardLayout;
