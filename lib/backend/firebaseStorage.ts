import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
	deleteObject,
	getDownloadURL,
	getStorage,
	list,
	ref,
	uploadBytes,
} from "firebase/storage";

const BUCKET_PREFIX = "images";

function getFirebaseApp(): FirebaseApp {
	const existing = getApps()[0];
	if (existing) return existing;

	const apiKey = process.env.FIREBASE_API_KEY;
	if (!apiKey) {
		throw new Error("FIREBASE_API_KEY is not set");
	}

	return initializeApp({
		apiKey,
		authDomain: process.env.FIREBASE_AUTH_DOMAIN,
		projectId: "portfolio-web-93047",
		storageBucket: "portfolio-web-93047.appspot.com",
		appId: process.env.FIREBASE_APP_ID,
	});
}

function storageRef(name: string) {
	return ref(getStorage(getFirebaseApp()), `${BUCKET_PREFIX}/${name}`);
}

export function safeImageName(name: string): string {
	const base = name.split(/[/\\]/).pop()?.trim() ?? "";
	if (!base || base === "." || base === ".." || base.includes("..")) {
		throw new Error("Invalid file name");
	}
	return base;
}

export function imageNameFromUrl(url: string): string | null {
	try {
		const parsed = new URL(url);
		const encoded = parsed.pathname.match(/\/o\/(.+)$/)?.[1];
		if (!encoded) return null;
		return safeImageName(decodeURIComponent(encoded));
	} catch {
		return null;
	}
}

export const STORAGE_PAGE_SIZE = 12;

export async function listImages(pageToken?: string): Promise<{
	files: { name: string; url: string }[];
	nextPageToken: string | null;
}> {
	const folder = ref(getStorage(getFirebaseApp()), `${BUCKET_PREFIX}/`);
	const listed = await list(folder, {
		maxResults: STORAGE_PAGE_SIZE,
		pageToken,
	});
	const urls = await Promise.all(
		listed.items.map((item) => getDownloadURL(item))
	);

	return {
		files: listed.items.map((item, index) => ({
			name: item.name,
			url: urls[index],
		})),
		nextPageToken: listed.nextPageToken ?? null,
	};
}

export async function uploadImage(
	data: Uint8Array,
	name: string,
	contentType: string
): Promise<{ name: string; url: string }> {
	const safeName = safeImageName(name);
	const fileRef = storageRef(safeName);
	await uploadBytes(fileRef, data, { contentType });
	const url = await getDownloadURL(fileRef);
	return { name: safeName, url };
}

export async function deleteImage(name: string): Promise<void> {
	await deleteObject(storageRef(safeImageName(name)));
}
