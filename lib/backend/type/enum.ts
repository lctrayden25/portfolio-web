export enum ProjectStatus {
	Draft = "draft",
	Published = "published",
}

export enum PostStatus {
	DRAFT = "draft",
	PUBLISHED = "published",
}

export function isPostStatus(value: unknown): value is PostStatus {
	return Object.values(PostStatus).some((status) => status === value);
}
