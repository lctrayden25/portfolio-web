import React from "react";

export interface SkillBoxProps {
	label: string;
	icon: React.ReactNode;
	size?: number;
}

const SkillBox = ({ label, icon, size }: SkillBoxProps) => {
	return (
		<div className="p-3 sm:p-4 md:p-6 shadow-xl rounded-xl hover:scale-105 ease-in duration-300 cursor-pointer">
			<div className="grid grid-cols-2 gap-4 justify-center items-center">
				<div className="m-auto">{icon}</div>
				<div className="flex flex-col items-center justify-center">
					<h3>{label}</h3>
				</div>
			</div>
		</div>
	);
};

export default SkillBox;
