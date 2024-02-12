import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	theme:
		typeof window !== "undefined" &&
		(window.matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light"),
};

const themeSlice = createSlice({
	name: "theme",
	initialState: initialState,
	reducers: {
		darkMode: (state, action) => {
			state.theme = action.payload || "dark";
		},
		lightMode: (state, action) => {
			state.theme = action.payload || "light";
		},
	},
});

export const { darkMode, lightMode } = themeSlice.actions;

export default themeSlice.reducer;
