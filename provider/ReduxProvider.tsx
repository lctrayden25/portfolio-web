"use client";
import { persistor, store } from "../redux/store";
import { Provider } from "react-redux";
import React, { useEffect } from "react";
import { PersistGate } from "redux-persist/integration/react";
import ThemeProvider from "./ThemeProvider";

const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
	return (
		<Provider store={store}>
			<PersistGate loading={false} persistor={persistor}>
				<ThemeProvider>{children}</ThemeProvider>
			</PersistGate>
		</Provider>
	);
};

export default ReduxProvider;
