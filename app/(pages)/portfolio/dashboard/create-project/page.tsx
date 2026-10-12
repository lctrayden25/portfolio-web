import CreateProjectForm from "@/components/form/CreateProjectForm";
import { listTagNames } from "@/lib/backend/query/tagQuery";

export default async function CreateProject() {
	const tagOptions = await listTagNames();
	return <CreateProjectForm tagOptions={tagOptions} />;
}
