"use client";

import { createContext, useContext, type ReactNode } from "react";

export type PortfolioSection = "about" | "skills" | "projects";

const PortfolioSectionContext = createContext<PortfolioSection>("about");

export function PortfolioSectionProvider({
	value,
	children,
}: {
	value: PortfolioSection;
	children: ReactNode;
}) {
	return (
		<PortfolioSectionContext.Provider value={value}>
			{children}
		</PortfolioSectionContext.Provider>
	);
}

export function usePortfolioSection() {
	return useContext(PortfolioSectionContext);
}
