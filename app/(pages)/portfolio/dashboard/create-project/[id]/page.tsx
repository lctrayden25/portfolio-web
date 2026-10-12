import CreateProjectForm from "@/components/form/CreateProjectForm";
import { listTagNames } from "@/lib/backend/query/tagQuery";

export default async function UpdateProject() {
	const tagOptions = await listTagNames();
	return <CreateProjectForm isUpdate tagOptions={tagOptions} />;
}
