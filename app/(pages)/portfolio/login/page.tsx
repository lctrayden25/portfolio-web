import { cookies } from "next/headers";
import LoginForm from "../../../../components/form/LoginForm";
import { hasSession } from "@/lib/backend/helper";

export default async function LoginPage() {
	return <LoginForm hasToken={await hasSession()} />;
}
