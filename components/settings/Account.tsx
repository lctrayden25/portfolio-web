"use client";

import { useSelector } from "react-redux";

const Account = () => {
	const { currentUser } = useSelector((state: any) => state.admin);
	const email = currentUser?.email as string | undefined;

	return (
		<section className="min-w-0 max-w-xl flex-1">
			<h3 className="text-xl font-medium tracking-normal text-zinc-100">
				Account
			</h3>
			<p className="mt-3 text-zinc-400">The email for this dashboard.</p>
			<dl className="mt-8 border-t border-zinc-800">
				<div className="flex flex-col gap-2 border-b border-zinc-800 py-6 sm:flex-row sm:items-baseline sm:justify-between">
					<dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">
						Email
					</dt>
					<dd className="break-all text-zinc-100">
						{email ?? "No email for this session."}
					</dd>
				</div>
			</dl>
		</section>
	);
};

export default Account;
