import React from "react";

const SkillTag = ({ skill }: { skill: string | string[] }) => {
	return (
		<div className="w-auto max-w-[500px] rounded-xl shadow-lg shadow-gray-300 px-3 py-1 cursor-pointer hover:scale-105 duration-300 ">
			{skill}
		</div>
	);
};

export default SkillTag;
