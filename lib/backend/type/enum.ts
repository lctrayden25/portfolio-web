export enum ProjectStatus {
	Draft = "draft",
	Published = "published",
}

export enum PostStatus {
	DRAFT = "draft",
	PUBLISHED = "published",
	PRIVATE = "private",
}

export function isPostStatus(value: unknown): value is PostStatus {
	return Object.values(PostStatus).some((status) => status === value);
}

export enum VisitorType {
	VISITOR = "visitor",
	TESTER = "tester",
}

export function isVisitorType(value: unknown): value is VisitorType {
	return Object.values(VisitorType).some((type) => type === value);
}
