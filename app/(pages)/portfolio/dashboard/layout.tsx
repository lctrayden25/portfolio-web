import { hasSession } from "@/lib/backend/helper";
import AuthWrapper from "@/provider/AuthWrapper";
import ReduxProvider from "@/provider/ReduxProvider";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
	title: "Dashboard",
	robots: { index: false, follow: false },
};

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	return (
		<ReduxProvider>
			<AuthWrapper hasToken={await hasSession()}>{children}</AuthWrapper>
		</ReduxProvider>
	);
};

export default DashboardLayout;
