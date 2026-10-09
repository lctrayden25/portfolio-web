import AnimateWrapper from "@/provider/AnimateWrapper";
import ReduxProvider from "@/provider/ReduxProvider";
import React from "react";

const LoginLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<ReduxProvider>
			<AnimateWrapper>{children}</AnimateWrapper>
		</ReduxProvider>
	);
};

export default LoginLayout;
