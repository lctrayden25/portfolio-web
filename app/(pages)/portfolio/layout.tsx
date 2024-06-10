import ReduxProvider from "@/provider/ReduxProvider";
import React from "react";

const PortfolioLayout = ({ children }: { children: React.ReactNode }) => {
	return <ReduxProvider>{children}</ReduxProvider>;
};

export default PortfolioLayout;
