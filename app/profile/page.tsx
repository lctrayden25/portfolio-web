"use client";

import { useApiDomain } from "@/helper/hook";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";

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

	const fetchProjectList = useCallback(async () => {
		try {
			const res = await fetch(`${domain}/api/project/listing`, {
				method: "GET",
                cache: 'no-store',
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
				const res = await fetch(`${domain}/api/project/delete/`, {
					method: "delete",
                    cache: 'no-store',
				});
			} catch (error) {
				console.log(error);
			}
		},
		[domain]
	);

	useEffect(() => {
		fetchProjectList();
	}, [fetchProjectList]);

	return (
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
					<Link
						href="/create-project"
						className="py-3 px-5 shadow-xl shadow-gray-400 rounded-xl uppercase bg-gradient-to-r from-[#5651e5] to-[#709dff] text-white hover:opacity-95"
					>
						Add New Project
					</Link>
					<Link href="/" className="uppercase hover:underline">
						Back To Home
					</Link>
				</div>
				<div className="flex flex-col gap-5 w-full">
					{listing &&
						listing?.map((list) => {
							return (
								<div
									key={list?._id}
									className="p-5 border border-slate-200 rounded-lg shadow-lg cursor-pointer hover:shadow-slate-300 hover:scale-[1.01] ease duration-200"
								>
									<div className="flex items-center justify-between">
										<p className="font-semibold text-xl">{list?.name}</p>
										<div className="flex items-center gap-5">
											<button className="uppercase hover:opacity-95 py-3 px-5">
												Edit
											</button>
											<button
												className="uppercase hover:opacity-95 py-3 px-5 text-white bg-red-600"
												onClick={() => onDelete(list?._id)}
											>
												Delete
											</button>
										</div>
									</div>
								</div>
							);
						})}
				</div>
			</div>
		</div>
	);
};

export default Profile;
