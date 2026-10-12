import { hasSession } from "@/lib/backend/helper";
import AuthWrapper from "@/provider/AuthWrapper";
import ReduxProvider from "@/provider/ReduxProvider";

export default async function EditPostLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<ReduxProvider>
			<AuthWrapper hasToken={await hasSession()}>{children}</AuthWrapper>
		</ReduxProvider>
	);
}
