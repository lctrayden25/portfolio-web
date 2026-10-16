"use client";

import SiteModal, { siteModalCloseClass } from "@/components/layout/SiteModal";
import type { VisitorSession } from "@/lib/backend/mutation/visitorAction";
import { useEffect, useRef, useState } from "react";

const DISMISS_KEY = "visitor-session-modal-dismissed";

function formatDate(value: string | null | undefined) {
	if (!value) return "—";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "—";
	return new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	}).format(date);
}

function sessionKey(session: VisitorSession) {
	return session.usedAt || session.expiresAt;
}

export default function VisitorSessionModal({
	session,
}: {
	session: VisitorSession;
}) {
	const [open, setOpen] = useState(false);
	const [shown, setShown] = useState(false);
	const closeTimer = useRef<number | null>(null);
	const key = sessionKey(session);

	useEffect(() => {
		try {
			if (localStorage.getItem(DISMISS_KEY) === key) return;
		} catch {
			// private mode / blocked storage — still show once this mount
		}
		setOpen(true);
	}, [key]);

	useEffect(() => {
		if (!open) return;
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		if (reduceMotion) {
			setShown(true);
			return;
		}
		setShown(false);
		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => setShown(true));
		});
	}, [open]);

	const close = () => {
		try {
			localStorage.setItem(DISMISS_KEY, key);
		} catch {
			// ignore
		}
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		setShown(false);
		if (closeTimer.current) window.clearTimeout(closeTimer.current);
		closeTimer.current = window.setTimeout(
			() => {
				setOpen(false);
				closeTimer.current = null;
			},
			reduceMotion ? 0 : 200
		);
	};

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") close();
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open, key]);

	useEffect(() => {
		return () => {
			if (closeTimer.current) window.clearTimeout(closeTimer.current);
		};
	}, []);

	return (
		<SiteModal
			open={open}
			shown={shown}
			onClose={close}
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
						Welcome
					</h3>
				</div>
				<button type="button" className={siteModalCloseClass} onClick={close}>
					Close
				</button>
			</div>
			<p className="mt-4 text-zinc-400">
				You have temporary access to view protected projects on this site.
			</p>
			<dl className="mt-8 grid gap-4 text-xs uppercase tracking-[0.18em] text-zinc-500 sm:grid-cols-2">
				<div>
					<dt className="text-zinc-600">Access started</dt>
					<dd className="mt-1 normal-case tracking-normal text-zinc-300">
						{formatDate(session.usedAt)}
					</dd>
				</div>
				<div>
					<dt className="text-zinc-600">Link expires</dt>
					<dd className="mt-1 normal-case tracking-normal text-zinc-300">
						{formatDate(session.expiresAt)}
					</dd>
				</div>
			</dl>
			<button
				type="button"
				onClick={close}
				className="mt-8 inline-flex items-center border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd]"
			>
				Continue
			</button>
		</SiteModal>
	);
}
