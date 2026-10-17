import { sitePageMainClass } from "@/components/layout/SiteHeaderShell";

export default function BlogFrame({ children }: { children: React.ReactNode }) {
	return <main className={sitePageMainClass}>{children}</main>;
}
