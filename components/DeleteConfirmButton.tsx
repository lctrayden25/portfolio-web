"use client";

import { useState, type ReactNode } from "react";

const buttonClass =
	"rounded-none bg-transparent bg-none p-0 uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

type DeleteConfirmButtonProps = {
	message: string;
	onConfirm: () => void | Promise<void | { error?: string }>;
	label?: string;
	confirmLabel?: string;
	cancelLabel?: string;
	disabled?: boolean;
	idleActions?: ReactNode;
	size?: "xs" | "sm";
	align?: "start" | "end";
	className?: string;
	confirming?: boolean;
	onConfirmingChange?: (confirming: boolean) => void;
	onBeginConfirm?: () => void;
};

export default function DeleteConfirmButton({
	message,
	onConfirm,
	label = "Delete",
	confirmLabel = "Confirm delete",
	cancelLabel = "Cancel",
	disabled = false,
	idleActions,
	size = "xs",
	align = "start",
	className = "",
	confirming: confirmingProp,
	onConfirmingChange,
	onBeginConfirm,
}: DeleteConfirmButtonProps) {
	const controlled = confirmingProp !== undefined;
	const [uncontrolledConfirming, setUncontrolledConfirming] = useState(false);
	const [pending, setPending] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const confirming = controlled ? confirmingProp : uncontrolledConfirming;
	const textSize = size === "sm" ? "text-sm" : "text-xs";
	const gapClass = size === "sm" ? "gap-6" : "gap-5";
	const busy = disabled || pending;

	const setConfirming = (next: boolean) => {
		if (!controlled) setUncontrolledConfirming(next);
		onConfirmingChange?.(next);
	};

	const beginConfirm = () => {
		onBeginConfirm?.();
		setError(null);
		setConfirming(true);
	};

	const handleConfirm = async () => {
		setPending(true);
		setError(null);
		try {
			const result = await onConfirm();
			if (result && typeof result === "object" && result.error) {
				setError(result.error);
				return;
			}
			setConfirming(false);
		} catch {
			setError("Could not delete.");
		} finally {
			setPending(false);
		}
	};

	if (confirming) {
		return (
			<div
				data-confirming=""
				className={`flex flex-col gap-3 ${align === "end" ? "items-end" : "items-start"} ${className}`}
			>
				<p className={`${textSize} text-zinc-400`}>{message}</p>
				<div className={`flex items-center ${gapClass}`}>
					<button
						type="button"
						disabled={busy}
						onClick={() => setConfirming(false)}
						className={`${buttonClass} ${textSize} text-zinc-400 hover:text-zinc-100`}
					>
						{cancelLabel}
					</button>
					<button
						type="button"
						disabled={busy}
						onClick={handleConfirm}
						className={`${buttonClass} ${textSize} text-red-400 hover:text-red-100`}
					>
						{pending ? "Deleting" : confirmLabel}
					</button>
				</div>
				{error ? (
					<p className={`${textSize} text-red-400`}>{error}</p>
				) : null}
			</div>
		);
	}

	return (
		<div className={`flex items-center ${gapClass} ${className}`}>
			{idleActions}
			<button
				type="button"
				disabled={busy}
				onClick={beginConfirm}
				className={`${buttonClass} ${textSize} text-red-400 hover:text-red-100`}
			>
				{label}
			</button>
		</div>
	);
}
