import React from "react";

const Footer = () => {
	return (
		<div className="w-full py-5 border-t-2">
			<div className="max-w-[1240px] mx-auto justify-between items-center w-full h-full px-5 text-center text-md font-mono">{`Rayden.Dev.${new Date().getFullYear()}`}</div>
		</div>
	);
};

export default Footer;
