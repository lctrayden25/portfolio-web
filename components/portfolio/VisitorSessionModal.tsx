"use client";

import SiteModal, { siteModalCloseClass } from "@/components/layout/SiteModal";
import type { VisitorSession } from "@/lib/backend/mutation/visitorAction";
import { formatDateTime } from "@/lib/shared";
import { useEffect } from "react";

export const VISITOR_SESSION_DISMISS_KEY = "visitor-session-modal-dismissed";

export function visitorSessionKey(session: VisitorSession) {
	return session.usedAt || session.expiresAt;
}

export function wasVisitorSessionDismissed(session: VisitorSession) {
	try {
		return (
			localStorage.getItem(VISITOR_SESSION_DISMISS_KEY) ===
			visitorSessionKey(session)
		);
	} catch {
		return false;
	}
}

export function dismissVisitorSession(session: VisitorSession) {
	try {
		localStorage.setItem(
			VISITOR_SESSION_DISMISS_KEY,
			visitorSessionKey(session) || ""
		);
	} catch {
		// ignore
	}
}

export default function VisitorSessionModal({
	session,
	open,
	shown,
	onClose,
}: {
	session: VisitorSession;
	open: boolean;
	shown: boolean;
	onClose: () => void;
}) {
	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open, onClose]);

	return (
		<SiteModal
			open={open}
			shown={shown}
			onClose={onClose}
			labelledBy="visitor-session-title"
		>
			<div className="flex items-start justify-between gap-6">
				<div>
					<p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
						Visitor access
					</p>
					<h3
						id="visitor-session-title"
						className="mt-3 text-2xl text-zinc-100"
					>
						Welcome {session.remarks ? `, ${session.remarks}` : ", Guest"}
					</h3>
				</div>
				<button type="button" className={siteModalCloseClass} onClick={onClose}>
					Close
				</button>
			</div>
			<p className="mt-4 text-zinc-400">
				You have temporary access to view protected projects on this site.
			</p>
			<dl className="mt-8 grid gap-4 text-xs uppercase tracking-[0.18em] text-zinc-500 sm:grid-cols-2">
				{/* <div>
					<dt className="text-zinc-600">Access started</dt>
					<dd className="text-lg mt-1 normal-case tracking-normal text-zinc-300">
						{formatDateTime(session.usedAt)}
					</dd>
				</div> */}
				<div>
					<dt className="text-zinc-600">Link expires</dt>
					<dd className="text-lg mt-1 normal-case tracking-normal text-zinc-300">
						{formatDateTime(session.expiresAt)}
					</dd>
				</div>
			</dl>
			<button
				type="button"
				onClick={onClose}
				className="mt-8 inline-flex items-center border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd]"
			>
				Continue
			</button>
		</SiteModal>
	);
}
