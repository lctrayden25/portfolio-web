"use client";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import { storage } from "@/firebase/page";
import { listAll, ref, getDownloadURL } from "firebase/storage";

const Firebase = () => {
	const [imageFiles, setImageFiles] = useState<
		Array<{ name: string; url: string }>
	>([]);

	const fetchFirebaseImageList = useCallback(async () => {
		const listRef = ref(storage, "images/");
		listAll(listRef)
			.then((res) => {
				res.items.forEach((itemRef) => {
					setImageFiles((prevFile) => [
						...prevFile,
						{ name: itemRef?.name, url: "" },
					]);
				});
			})
			.catch((error: any) => {
				console.log(error);
				setImageFiles([]);
			});
	}, []);

	return (
		<AnimateWrapper>
			<div className="w-full min-h-screen p-5">
				<div className="flex flex-col w-full">
					<div className="flex gap-5 items-center">
						<Link href={"/profile"} className="uppercase underline">
							Back
						</Link>
						<p className="text-xl font-semibold">Firebase Storage</p>
					</div>
					<button
						onClick={fetchFirebaseImageList}
						className="my-5 w-full sm:max-w-sm"
					>
						Fetch List
					</button>
					<div className="flex flex-col">
						{imageFiles?.length > 0 &&
							imageFiles?.map((file, index) => (
								<div key={index} className="flex items-center">
									{file?.name}
								</div>
							))}
					</div>
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default withAuth(Firebase);
