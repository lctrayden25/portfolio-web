import { redirect } from "next/navigation";

export default function StoragePage() {
	redirect("/portfolio/dashboard/settings?section=storage");
}
