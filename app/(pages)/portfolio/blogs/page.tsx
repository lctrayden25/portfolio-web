import { hasSession } from "@/lib/backend/helper";
import BlogsPage from "./page-client";

export default async function Page() {
	return <BlogsPage loggedIn={await hasSession()} />;
}
