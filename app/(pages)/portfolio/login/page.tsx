import { cookies } from "next/headers";
import LoginForm from "../../../../components/form/LoginForm";

export default async function LoginPage() {
	const hasToken = Boolean((await cookies()).get("token")?.value);
	console.log({ hasToken })
	return <LoginForm hasToken={hasToken} />;
}
