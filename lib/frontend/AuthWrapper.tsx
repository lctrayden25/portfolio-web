import React from "react";
import { useSelector } from "react-redux";

const AuthWrapper = () => {
	const { currentUser } = useSelector((state: any) => state.admin);
	return <div>AuthWrapper</div>;
};

export const withAuth = () => {
	return <></>;
};
