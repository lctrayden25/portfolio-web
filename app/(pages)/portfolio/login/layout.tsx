import ReduxProvider from "@/provider/ReduxProvider";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
	title: "Login",
	robots: { index: false, follow: false },
};

const LoginLayout = ({ children }: { children: React.ReactNode }) => {
	return <ReduxProvider>{children}</ReduxProvider>;
};

export default LoginLayout;
