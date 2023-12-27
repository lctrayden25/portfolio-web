import React from "react";

const Footer = () => {
	return (
		<div className="w-full border-t-2 py-5 md:py-8 mt-16">
			<div className="max-w-[1240px] mx-auto justify-between items-center w-full h-full px-5 text-center text-xs md:text-sm font-mono">{`© Rayden Li ${new Date().getFullYear()} All rights reserved.`}</div>
		</div>
	);
};

export default Footer;
