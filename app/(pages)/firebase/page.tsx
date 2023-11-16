"use client";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import { storage } from "@/firebase/page";
import { listAll, ref, getDownloadURL, deleteObject } from "firebase/storage";
import PageWrapper from "@/components/layout/PageWrapper";
import Image from "next/image";
import { MdDeleteForever } from "react-icons/md";

const Firebase = () => {
	const [imageFiles, setImageFiles] = useState<
		Array<{ name: string; url: string }>
	>([]);

	const fetchFirebaseImageList = useCallback(async () => {
		const listRef = ref(storage, "images/");
		listAll(listRef)
			.then(async (res) => {
				const urls = await Promise.all(
					res?.items?.map((item) => getDownloadURL(item))
				);

				res.items.forEach((itemRef, index) => {
					setImageFiles((prevFile) => [
						...prevFile,
						{ name: itemRef?.name, url: urls?.[index] },
					]);
				});
			})
			.catch((error: any) => {
				console.log(error);
				setImageFiles([]);
			});
	}, []);

	const handleImageDelete = useCallback(
		async (name: string) => {
			if (!name) return;

			const deserfRef = ref(storage, `images/${name}`);

			deleteObject(deserfRef)
				.then(() => {
					alert("Deleted from firebase");
					const newImageFiles = imageFiles?.filter(
						(file) => file?.name !== name
					);
					setImageFiles(newImageFiles);
				})
				.catch((error: any) => {
					console.log("delete failure: ", error);
				});
		},
		[imageFiles]
	);

	return (
		<PageWrapper>
			<div className="flex flex-col w-full items-center">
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
				<div className="flex flex-col w-full gap-5">
					{imageFiles?.length > 0 &&
						imageFiles?.map((file, index) => (
							<div
								key={index}
								className="flex items-center shadow-md p-3 rounded-lg justify-between"
							>
								<div className="flex items-center gap-3">
									<Image
										loading="lazy"
										src={file?.url}
										alt={"cover"}
										width={50}
										height={50}
									/>
									{file?.name}
								</div>
								<MdDeleteForever
									size={"25px"}
									onClick={() => handleImageDelete(file?.name)}
									className="cursor-pointer hover:scale-110 transition-all ease"
								/>
							</div>
						))}
				</div>
			</div>
		</PageWrapper>
	);
};

export default withAuth(Firebase);
