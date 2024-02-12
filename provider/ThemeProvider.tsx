"use client";
import { useDarkMode } from "@/lib/frontend/hook";
import React, { useEffect } from "react";

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
	const { initalDarkMode } = useDarkMode();
	useEffect(() => {
		initalDarkMode();
	}, [initalDarkMode]);
	return <>{children}</>;
};

export default ThemeProvider;
