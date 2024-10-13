import React from "react";

type SkeletonProps = {
	isLoading: boolean;
};

const Skeleton = ({ isLoading }: SkeletonProps) => {
	return (
		<div
			className={`relative flex items-center justify-center h-max-[300px] h-full w-full shadow-xl shadow-gray-400 dark:shadow-black dark:bg-gray-900 rounded-xl p-4 group hover:bg-gradient-to-r from-[#5651e5] to-[#709dff] 
				animate-pulse
			`}
		></div>
	);
};

export default Skeleton;
