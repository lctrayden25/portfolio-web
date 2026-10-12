import { hasSession } from "@/lib/backend/helper";
import AuthWrapper from "@/provider/AuthWrapper";
import ReduxProvider from "@/provider/ReduxProvider";
import { cookies } from "next/headers";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	return (
		<ReduxProvider>
			<AuthWrapper hasToken={await hasSession()}>{children}</AuthWrapper>
		</ReduxProvider>
	);
};

export default DashboardLayout;
