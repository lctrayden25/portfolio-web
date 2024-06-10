import AnimateWrapper from "@/components/animation/AnimateWrapper";
import React from "react";

const LoginLayout = ({ children }: { children: React.ReactNode }) => {
	return <AnimateWrapper>{children}</AnimateWrapper>;
};

export default LoginLayout;
