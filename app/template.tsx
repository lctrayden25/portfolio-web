import AnimateWrapper from "@/provider/AnimateWrapper";

export default function Template({ children }: { children: React.ReactNode }) {
	return <AnimateWrapper>{children}</AnimateWrapper>;
}
