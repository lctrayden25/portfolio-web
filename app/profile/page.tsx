"use client";

import { useApiDomain } from "@/helper/hook";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Image from "next/image";
import AnimateWrapper from "@/components/animation/AnimateWrapper";

type ListingData = {
	createdAt: string;
	descriptions: string | string[];
	imageSrc: string;
	name: string;
	tags: string | string[];
	updatedAt: string;
	_id: string;
}[];

const Profile = () => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const [listing, setListing] = useState<ListingData>([]);
	const { domain } = useApiDomain();
	const router = useRouter();

	const fetchProjectList = useCallback(async () => {
		try {
			const res = await fetch(`${domain}/api/project`, {
				method: "GET",
				cache: "no-store",
				next: { revalidate: 0 },
			});
			const data = await res?.json();
			if (data) {
				setListing(data);
			}
		} catch (error) {
			console.log(error);
		}
	}, [domain]);

	const onDelete = useCallback(
		async (id: string) => {
			try {
				const res = await fetch(`${domain}/api/project/${id}`, {
					method: "DELETE",
					cache: "no-store",
				});
				const data = await res?.json();
				if (data?.message) {
					setListing(listing?.filter((list) => list?._id !== id));
				}
			} catch (error) {
				console.log(error);
			}
		},
		[domain, listing]
	);

	const onDeleteAll = useCallback(async () => {
		try {
			const res = await fetch(`${domain}/api/project`, {
				method: "DELETE",
				cache: "no-store",
			});
			const data = await res?.json();
			if (data?.acknowledged) {
				setListing([]);
			}
		} catch (error) {
			console.log(error);
		}
	}, [domain]);

	useEffect(() => {
		fetchProjectList();
	}, [fetchProjectList]);

	return (
		<AnimateWrapper>
			<div className="w-full h-screen p-5">
				<div className="flex flex-col gap-10 items-center justify-center max-w-3xl mx-auto">
					<div className="flex flex-col gap-4 items-center mt-10">
						<p className="text-2xl md:text-3xl lg:text-4xl whitespace-nowrap">
							Welcome back,
						</p>
						<p className="text-2xl md:text-3xl lg:text-4xl font-semibold whitespace-nowrap text-[#5651e5]">
							{currentUser?.email}
						</p>
					</div>
					<div className="flex items-center gap-5 flex-col md:flex-row">
						<div className="flex flex-col sm:flex-row items-center gap-5 w-full">
							<Link
								href="/create-project"
								className="w-full whitespace-nowrap py-3 px-5 shadow-xl shadow-gray-400 rounded-lg uppercase bg-gradient-to-r from-[#5651e5] to-[#709dff] text-white hover:opacity-95"
							>
								Add New Project
							</Link>
							<Link
								className="w-full whitespace-nowrap py-3 px-5 rounded-lg uppercase hover:opacity-95 bg-gradient-to-r from-[red] to-[#dd7575] text-white text-center"
								onClick={onDeleteAll}
								href="javascript:void(0)"
							>
								Delete All
							</Link>
						</div>
						<Link href="/" className="uppercase hover:underline">
							Back To Home
						</Link>
					</div>
					<div className="flex flex-col gap-5 w-full mb-10 items-center">
						{listing && listing?.length > 0 ? (
							listing?.map((list) => {
								return (
									<div
										key={list?._id}
										className="p-5 w-full border border-slate-200 rounded-lg shadow-lg cursor-pointer hover:shadow-slate-300 ease duration-200"
									>
										<div className="flex flex-col sm:flex-row items-center justify-between gap-5">
											<div className="flex items-center gap-3 w-full">
												<div className="w-20 h-20 object-cover border border-slate-300 flex justify-center items-center">
													<Image
														src={list?.imageSrc}
														height={100}
														width={100}
														alt={list?.name}
													/>
												</div>
												<p className="font-semibold text-xl">{list?.name}</p>
											</div>
											<div>
												<div className="flex flex-row items-start sm:items-center gap-4 sm:gap-5 justify-end w-full">
													<Link
														href={`/create-project/${list?._id}`}
														className="uppercase hover:opacity-95 hover:underline text-sm font-semibold"
													>
														Edit
													</Link>
													<Link
														className="uppercase hover:opacity-95 hover:underline text-red-600 text-sm font-semibold"
														onClick={() => onDelete(list?._id)}
														href="javascript:void(0)"
													>
														Delete
													</Link>
												</div>
											</div>
										</div>
									</div>
								);
							})
						) : (
							<p className="text-red-700 text-xl">No Projects</p>
						)}
					</div>
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default Profile;
