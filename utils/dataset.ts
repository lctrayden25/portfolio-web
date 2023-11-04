import swanson from "@/public/images/swanson.png";
import campbells from "@/public/images/campbells.png";
import ephmall from "@/public/images/ephmall.png";
import orientalPatron from "@/public/images/oriental-patron.png";
import hectoron from "@/public/images/hectoron.png";
import charityToday from "@/public/images/charity-today.png";

export const projectData = [
	{
		title: "Charity Today",
		imgSrc: charityToday.src,
		url: "",
		tags: [
			"Content Management System",
			"TypeScript",
			"React.js",
			"Next.js",
			"Apollo GraphQL",
			"Ant Design",
		],
		descriptions: [
			"Custom CMS devloped with Next.js (frontend) and Express.js (backend)",
			"Dynamic form builder by Ant Design",
			"CURD operation with Apollo Client and Apollo GraphQL",
		],
		key: "charityToday",
	},
	{
		title: "Ephmall",
		imgSrc: ephmall.src,
		url: "",
		tags: ["PHP", "WooCommerece", "MySQL", "Bootstrap", "jQuery"],
		descriptions: [
			"Responsive fullstack web development of Ephmall website revamp.",
			"Custom CMS development of Wordpress and WooCommerce for client managing product and collecting user data",
			"Wordpress plugin utilization",
		],
		key: "ephmall",
	},
	{
		title: "Campbells Kitchen",
		imgSrc: campbells.src,
		url: "",
		tags: ["PHP", "WordPress", "MySQL", "jQuery", "GSAP"],
		descriptions: [
			"Responsive front-end web development of Campbells Kitchen website revamp.",
			"Custom CMS development of Wordpress for client managing receipe and campaign content",
		],
		key: "campbellskitchen",
	},
	{
		title: "Swanson Cooking",
		imgSrc: swanson.src,
		url: "",
		tags: ["PHP", "WordPress", "MySQL", "jQuery"],
		descriptions: [
			"Responsive front-end web development of Swanson Cooking website revamp.",
			"Custom CMS development of Wordpress for client managing receipe and campaign content",
		],
		key: "swansoncooking",
	},
	// {
	// 	title: "Hectoron",
	// 	imgSrc: hectoron.src,
	// 	url: "",
	// 	tags: ["PHP", "jQuery", "JavaScript"],
	// 	descriptions: ["Responsive front-end web development of Hectoron."],
	// 	key: "hectoron",
	// },
	// {
	// 	title: "Oriental Patron",
	// 	imgSrc: orientalPatron.src,
	// 	url: "",
	// 	tags: ["PHP", "Laravel", "Bootstrap", "jQuery", "MySQL"],
	// 	descriptions: [
	// 		"Responsive fullstack web development of Oriental Patron.",
	// 		"Php Laraval as backend and Twill as CMS for client managing content",
	// 	],
	// 	key: "orientalPatron",
	// },
];
