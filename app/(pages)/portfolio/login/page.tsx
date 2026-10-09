import { cookies } from "next/headers";
import LoginForm from "../../../../components/form/LoginForm";

export default function LoginPage() {
	const hasToken = Boolean(cookies().get("token")?.value);
	return <LoginForm hasToken={hasToken} />;
}
