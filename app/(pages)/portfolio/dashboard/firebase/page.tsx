"use client";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import { storage } from "@/firebase/page";
import { listAll, ref, getDownloadURL, deleteObject } from "firebase/storage";
import PageWrapper from "@/components/layout/PageWrapper";
import Image from "next/image";
import { MdDeleteForever } from "react-icons/md";
import Spinner from "@/components/animation/Spinner";

const Firebase = () => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [imageFiles, setImageFiles] = useState<
		Array<{ name: string; url: string }>
	>([]);

	const fetchFirebaseImageList = useCallback(async () => {
		setIsLoading(true);
		const listRef = ref(storage, "images/");
		listAll(listRef)
			.then(async (res) => {
				const urls = await Promise.all(
					res?.items?.map((item) => getDownloadURL(item))
				);

				const files = res.items.map((itemRef, index) => {
					return { name: itemRef?.name, url: urls?.[index] };
				});

				setImageFiles(files);
				setIsLoading(false);
			})
			.catch((error: any) => {
				console.log(error);
				setImageFiles([]);
				setIsLoading(false);
			});
	}, []);

	const handleImageDelete = useCallback(
		async (name: string) => {
			try {
				setIsLoading(true);
				if (!name) return;

				const deserfRef = ref(storage, `images/${name}`);

				deleteObject(deserfRef)
					.then(() => {
						alert("Deleted from firebase");
						const newImageFiles = imageFiles?.filter(
							(file) => file?.name !== name
						);
						setImageFiles(newImageFiles);
						setIsLoading(false);
					})
					.catch((error: any) => {
						console.log("delete failure: ", error);
						throw new Error(error)
					});
			} catch (error) {
				console.log(error);
				setIsLoading(false);
			}
		},
		[imageFiles]
	);

	return (
		<PageWrapper>
			<div className="flex flex-col w-full items-center my-10">
				<div className="flex gap-5 items-center">
					<Link
						href={"/portfolio/dashboard"}
						className="uppercase underline dark:text-white"
					>
						Back
					</Link>
					<p className="text-xl font-semibold  dark:text-white">
						Firebase Storage
					</p>
				</div>
				<button
					disabled={isLoading}
					onClick={fetchFirebaseImageList}
					className="my-5 w-full sm:max-w-sm disabled:cursor-not-allowed dark:shadow-sm"
				>
					{isLoading ? "Loading..." : "Fetch Images"}
				</button>
				<div className="flex flex-col w-full gap-5">
					{!isLoading ? (
						imageFiles?.length > 0 &&
						imageFiles?.map((file, index) => (
							<div
								key={index}
								className="flex items-center shadow-md p-3 rounded-lg justify-between"
							>
								<div className="flex items-center gap-3 dark:text-white">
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
									className={`${
										isLoading ? "cursor-not-allowed" : "cursor-pointer"
									} hover:scale-110 transition-all ease text-red-600`}
								/>
							</div>
						))
					) : (
						<Spinner />
					)}
				</div>
			</div>
		</PageWrapper>
	);
};

export default withAuth(Firebase);
