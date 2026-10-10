import type { PortfolioSection } from "@/provider/SectionContext";

export type NavLink = {
	href: string;
	label: string;
};

export const portfolioLink: NavLink = {
	href: "/portfolio",
	label: "Portfolio",
};

export const blogsLink: NavLink = {
	href: "/portfolio/blogs",
	label: "Blogs",
};

export const dashboardLink: NavLink = {
	href: "/portfolio/dashboard",
	label: "Dashboard",
};

export const settingsLink: NavLink = {
	href: "/portfolio/dashboard/settings",
	label: "Settings",
};

export const loginLink: NavLink = {
	href: "/portfolio/login",
	label: "Login",
};

export const accountMenuLinks: NavLink[] = [dashboardLink, settingsLink];

export const portfolioSectionLinks: {
	key: PortfolioSection;
	label: string;
	href: string;
}[] = [
	{ key: "about", label: "About", href: "#about" },
	{ key: "skills", label: "Skills", href: "#skills" },
	{ key: "projects", label: "Projects", href: "#projects" },
];

export const blogsPageLinks: NavLink[] = [portfolioLink, blogsLink];

export const dashboardPageLinks: NavLink[] = [
	portfolioLink,
	blogsLink,
	settingsLink,
];

export const settingsPageLinks: NavLink[] = [
	portfolioLink,
	dashboardLink,
	blogsLink,
	settingsLink,
];

export const loginPageLinks: NavLink[] = [portfolioLink];

export const notFoundLinks: NavLink[] = [portfolioLink];

export const createProjectLinks: NavLink[] = [dashboardLink];
