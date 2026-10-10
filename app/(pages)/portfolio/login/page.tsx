import { cookies } from "next/headers";
import LoginForm from "../../../../components/form/LoginForm";

export default function LoginPage() {
	const hasToken = Boolean(cookies().get("token")?.value);
	console.log({ hasToken })
	return <LoginForm hasToken={hasToken} />;
}
