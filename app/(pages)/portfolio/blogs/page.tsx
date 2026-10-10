import { hasSession } from "@/lib/backend/helper";
import BlogsPage from "./page-client";

export default function Page() {
	return <BlogsPage loggedIn={hasSession()} />;
}
