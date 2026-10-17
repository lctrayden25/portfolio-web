import { AiOutlineMail } from "react-icons/ai";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const iconButtonHoverClass = "group-hover:text-[#8b7cff] transition-colors duration-300 ease-in-out";

export const socialLinkIconsMap = {
	linkedin: <FaLinkedinIn size={25} className={iconButtonHoverClass} />,
	github: <FaGithub size={25} className={iconButtonHoverClass} />,
	mail: <AiOutlineMail size={25} className={iconButtonHoverClass} />,
};

// export const socialLink = [
// 	{
// 		key: "linkedin",
// 		icon: <FaLinkedinIn size={25} />,
// 	},
// 	{
// 		key: "github",
// 		icon: <FaGithub size={25} />,
// 	},
// 	{
// 		key: "mail",
// 		icon: <AiOutlineMail size={25} />,
// 	},
// ];
