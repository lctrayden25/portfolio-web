"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Image from "next/image";
import LinkButton from "@/components/LinkButton";
import InfoModal from "@/components/InfoModal";
import { ProjectStatus } from "@/utils/constant";
import Spinner from "@/components/animation/Spinner";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import PageWrapper from "@/components/layout/PageWrapper";
import { MdDeleteForever } from "react-icons/md";
import { FaPlusCircle, FaHome } from "react-icons/fa";
import { SiFirebase } from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import { AiOutlineDatabase } from "react-icons/ai";

import { CiEdit } from "react-icons/ci";
import CustomButton from "@/components/CustomButton";
import { useApiDomain } from "@/lib/frontend/hooks/useApiDomain";

type ListingData = {
	createdAt: string;
	descriptions: string | string[];
	imageSrc: string;
	name: string;
	tags: string | string[];
	status?: ProjectStatus;
	updatedAt: string;
	_id: string;
}[];

const Dashboard = () => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const [listing, setListing] = useState<ListingData>([]);
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const [loading, setLoading] = useState<boolean>(false);
	const { domain } = useApiDomain();

	const fetchProjectList = useCallback(async () => {
		setLoading(true);
		try {
			const res = await fetch(`${domain}/api/project`, {
				method: "GET",
				cache: "no-store",
				credentials: "include",
			});
			const data = await res?.json();
			if (data) {
				setListing(data);
				setLoading(false);
			}
		} catch (error) {
			console.log(error);
			setLoading(false);
		}
	}, [domain]);

	const onDelete = useCallback(
		async (id: string) => {
			try {
				const res = await fetch(`${domain}/api/project/${id}`, {
					method: "DELETE",
					cache: "no-store",
					credentials: "include",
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
				credentials: "include",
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
		<PageWrapper>
			<div className="flex flex-col gap-4 items-center mt-10">
				<p className="text-2xl md:text-3xl lg:text-4xl whitespace-nowrap dark:text-white">
					Welcome back,
				</p>
				<p className="text-2xl md:text-3xl lg:text-4xl font-semibold whitespace-nowrap text-[#5651e5]">
					{currentUser?.email}
				</p>
				<Link
					href="/portfolio/dashboard/logs"
					className="flex items-center justify-center gap-1 uppercase hover:underline w-full text-center whitespace-nowrap dark:text-white"
				>
					<AiOutlineDatabase /> Logs
				</Link>
			</div>
			<div className="flex items-center gap-5 flex-col w-full">
				<div className="flex flex-col sm:flex-row items-center gap-5 w-full">
					<LinkButton
						label="Add New Project"
						href="/portfolio/dashboard/create-project"
						icon={<FaPlusCircle size={"15px"} />}
					/>
					{listing && listing?.length > 0 && (
						<CustomButton
							label="Delete All"
							onClick={() => setIsOpen(true)}
							variant="error"
							icon={<MdDeleteForever size={"20px"} />}
						/>
					)}
				</div>
				<div className="flex flex-row gap-5 items-center">
					<Link
						href="/portfolio"
						className="flex items-center gap-1 uppercase hover:underline w-full text-center dark:text-white"
					>
						<FaHome />
						Back To Home
					</Link>
					<Link
						href="/portfolio/dashboard/firebase"
						className="flex items-center gap-1 uppercase hover:underline w-full text-center whitespace-nowrap dark:text-white"
					>
						<FaDatabase /> Firebase Storage
					</Link>
				</div>
			</div>
			<div className="flex flex-col gap-5 w-full mb-10 items-center">
				{loading ? (
					<Spinner />
				) : listing && listing?.length > 0 ? (
					listing?.map((list) => {
						return (
							<div
								key={list?._id}
								className={`group px-5 py-3 w-full border ${
									list?.status === ProjectStatus?.Published
										? "border-none"
										: "border-yellow-500"
								} rounded-lg shadow-lg cursor-pointer hover:shadow-slate-300 dark:hover:shadow-none ease duration-200 hover:bg-gradient-to-r from-[#5651e5] to-[#5651e5] hover:border-none`}
							>
								<div className="relative flex flex-col-reverse sm:flex-row items-center justify-between gap-1 sm:gap-5">
									<div className="flex items-center gap-3 w-full">
										<div className="w-[80px] h-[80px] rounded-lg border border-slate-300 flex justify-center items-center group-hover:border-none ease transition-all">
											<Image
												src={list?.imageSrc}
												height={100}
												width={100}
												alt={list?.name}
												className="w-[80px] min-h-[80px] object-contain"
											/>
										</div>
										<p className="font-semibold text-md md:text-lg group-hover:text-white max-w-[160px] sm:max-w-max dark:text-white">
											{list?.name}
										</p>
									</div>
									<div className="hidden group-hover:block w-full h-full absolute translate-x-[-50%] translate-y-[-50%] top-[50%] left-[50%]">
										<div className="flex flex-row-reverse sm:flex-row items-start sm:items-center gap-4 sm:gap-5 justify-between sm:justify-end w-full">
											<Link
												href={`/portfolio/dashboard/create-project/${list?._id}`}
												className="flex items-center gap-1 uppercase hover:opacity-95 hover:underline text-sm font-semibold text-white"
											>
												<CiEdit />
												Edit
											</Link>
											<Link
												className="flex items-center gap-1 uppercase hover:opacity-95 hover:underline text-red-400 text-sm font-semibold"
												onClick={() => onDelete(list?._id)}
												href="javascript:void(0)"
											>
												<MdDeleteForever />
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
			<InfoModal
				title={"Delete All Project"}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				titleCenter={true}
			>
				<div className="flex flex-col gap-5">
					<p className="text-center text-md md:text-xl">
						Are you sure delete all projects ?
					</p>
					<div className="flex gap-4 justify-end">
						<CustomButton label="Yes" onClick={onDeleteAll} variant="error" />
						<CustomButton label="No" onClick={() => setIsOpen(false)} />
					</div>
				</div>
			</InfoModal>
		</PageWrapper>
	);
};

export default withAuth(Dashboard);
