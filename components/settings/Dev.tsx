"use client";

import { VISITOR_SESSION_DISMISS_KEY } from "@/components/portfolio/VisitorSessionModal";
import { revalidateTagAll } from "@/lib/backend/helper/revalidateTagAll";
import { clearVisitorTokenCookies } from "@/lib/backend/mutation/visitorAction";
import { useState } from "react";

const actionClass =
	"inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#8b7cff]/40 disabled:hover:bg-transparent disabled:hover:text-[#8b7cff]";

const Dev = () => {
	const [pending, setPending] = useState<"visitor" | "tags" | null>(null);
	const [message, setMessage] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	const onClearVisitorSession = async () => {
		if (pending) return;
		setPending("visitor");
		setMessage(null);
		setError(null);
		try {
			const result = await clearVisitorTokenCookies();
			if ("error" in result && result.error) {
				setError(result.error);
				return;
			}
			try {
				localStorage.removeItem(VISITOR_SESSION_DISMISS_KEY);
			} catch {
				// ignore
			}
			setMessage("Visitor session cookie cleared.");
		} catch {
			setError("Could not clear the visitor session.");
		} finally {
			setPending(null);
		}
	};

	const onRevalidateAll = async () => {
		if (pending) return;
		setPending("tags");
		setMessage(null);
		setError(null);
		try {
			await revalidateTagAll();
			setMessage("Cache tags revalidated.");
		} catch {
			setError("Could not revalidate all tags.");
		} finally {
			setPending(null);
		}
	};

	return (
		<section className="min-w-0 flex-1">
			<h3 className="text-xl font-medium tracking-normal text-zinc-100">
				Dev
			</h3>
			<p className="mt-3 text-zinc-400">
				Tools and shortcuts for testing site behavior.
			</p>

			<div className="mt-8 flex flex-col gap-4 border-t border-zinc-800 pt-8">
				<div>
					<p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
						Visitor session
					</p>
					<p className="mt-2 text-sm text-zinc-400">
						Remove the current browser visitor cookie and modal dismiss state.
					</p>
				</div>
				<div>
					<button
						type="button"
						className={actionClass}
						disabled={pending !== null}
						onClick={onClearVisitorSession}
					>
						{pending === "visitor" ? "Clearing" : "Clear visitor session"}
					</button>
				</div>
				<div>
					<p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
						Cache
					</p>
					<p className="mt-2 text-sm text-zinc-400">
						Revalidate posts, projects, visitors, skills, and the public
						profile.
					</p>
				</div>
				<div>
					<button
						type="button"
						className={actionClass}
						disabled={pending !== null}
						onClick={onRevalidateAll}
					>
						{pending === "tags" ? "Revalidating" : "Revalidate all tags"}
					</button>
				</div>
				{message ? <p className="text-sm text-[#8b7cff]">{message}</p> : null}
				{error ? <p className="text-sm text-red-400">{error}</p> : null}
			</div>
		</section>
	);
};

export default Dev;
