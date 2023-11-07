"use client";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import { withAuth } from "@/lib/frontend/AuthWrapper";
import Link from "next/link";
import React, { useCallback } from "react";
import { storage } from "@/firebase/page";
import { listAll, ref } from "firebase/storage";

const Firebase = () => {

	const fetchFirebase = useCallback(async () => {
		const listRef = ref(storage, "images/")
		listAll(listRef).then((res) => {
			res.prefixes.forEach((folderRef) => {
				console.log(folderRef)
			});
			res.items.forEach((itemRef) => {
				console.log(itemRef)
			});
		}).catch((error: any) => {
			console.log(error)
		})
	},[])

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
						<button onClick={fetchFirebase}>Fetch List</button>
				</div>
			</div>
		</AnimateWrapper>
	);
};

export default withAuth(Firebase);
