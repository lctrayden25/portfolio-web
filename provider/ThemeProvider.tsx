"use client";
import { useDarkMode } from "@/lib/frontend/hooks/useDarkMode";
import React, { useEffect } from "react";

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
	const { initialDarkMode } = useDarkMode();
	useEffect(() => {
		initialDarkMode();
	}, [initialDarkMode]);
	return <>{children}</>;
};

export default ThemeProvider;
