import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	currentUser: null,
	loading: false,
};

const adminSlice = createSlice({
	name: "admin",
	initialState: initialState,
	reducers: {
		loginStart: (state) => {
			state.loading = true;
		},
		loginSuccess: (state, action) => {
			state.loading = false;
			state.currentUser = action.payload;
		},
		loginFailure: (state) => {
			state.loading = false;
			state.currentUser = null;
		},
		logoutStart: (state) => {
			state.loading = true;
		},
		logoutSuccess: (state) => {
			state.loading = false;
			state.currentUser = null;
		},
		logoutFailure: (state) => {
			state.loading = false;
			state.currentUser = null;
		},
	},
});

export const {
	loginStart,
	loginSuccess,
	loginFailure,
	logoutStart,
	logoutSuccess,
	logoutFailure,
} = adminSlice.actions;

export default adminSlice.reducer;
