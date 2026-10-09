import { cn } from "@/lib/frontend/helper";
import React, { useEffect, useRef, useState } from "react";

type InputProps = React.DetailedHTMLProps<
	React.InputHTMLAttributes<HTMLInputElement>,
	HTMLInputElement
> & {
	endSlot?: boolean;
};

type TextareaProps = React.DetailedHTMLProps<
	React.TextareaHTMLAttributes<HTMLTextAreaElement>,
	HTMLTextAreaElement
>;

const clearButtonClass =
	"absolute rounded-none bg-transparent bg-none p-0 text-lg leading-none text-zinc-500 shadow-none hover:text-zinc-100";

const skipTypes = new Set([
	"file",
	"checkbox",
	"radio",
	"hidden",
	"button",
	"submit",
	"range",
	"color",
]);

function assignRef<T>(ref: React.ForwardedRef<T>, node: T | null) {
	if (typeof ref === "function") ref(node);
	else if (ref) ref.current = node;
}

function setNativeValue(
	element: HTMLInputElement | HTMLTextAreaElement,
	value: string
) {
	const prototype =
		element instanceof HTMLTextAreaElement
			? HTMLTextAreaElement.prototype
			: HTMLInputElement.prototype;
	const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
	setter?.call(element, value);
	element.dispatchEvent(new Event("input", { bubbles: true }));
}

function useFilled(read: () => string) {
	const [filled, setFilled] = useState(false);
	useEffect(() => {
		const next = read().length > 0;
		setFilled((current) => (current === next ? current : next));
	});
	return [filled, setFilled] as const;
}

const FieldInput = React.forwardRef<HTMLInputElement, InputProps>(
	(
		{
			className,
			onChange,
			type = "text",
			value,
			defaultValue,
			disabled,
			readOnly,
			endSlot = false,
			...props
		},
		ref
	) => {
		const innerRef = useRef<HTMLInputElement | null>(null);
		const clearable = !skipTypes.has(type) && !disabled && !readOnly;
		const [filled, setFilled] = useFilled(() => innerRef.current?.value ?? "");
		const showClear = clearable && filled;

		return (
			<div className={clearable ? "relative w-full" : "contents"}>
				<input
					ref={(node) => {
						innerRef.current = node;
						assignRef(ref, node);
					}}
					type={type}
					disabled={disabled}
					readOnly={readOnly}
					{...(value !== undefined ? { value } : { defaultValue })}
					{...props}
					onChange={(event) => {
						setFilled(event.target.value.length > 0);
						onChange?.(event);
					}}
					className={cn(
						"w-full rounded-lg border border-slate-200 bg-white p-3",
						type === "search" &&
							"[&::-webkit-search-cancel-button]:appearance-none",
						className,
						showClear && (endSlot ? "pr-20" : "pr-10")
					)}
				/>
				{showClear ? (
					<button
						type="button"
						aria-label="Clear"
						onClick={() => {
							const input = innerRef.current;
							if (!input) return;
							setNativeValue(input, "");
							setFilled(false);
							input.focus();
						}}
						className={cn(
							clearButtonClass,
							"top-1/2 -translate-y-1/2",
							endSlot ? "right-11" : "right-3"
						)}
					>
						×
					</button>
				) : null}
			</div>
		);
	}
);

FieldInput.displayName = "FieldInput";

const FieldTextarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	(
		{ className, onChange, value, defaultValue, disabled, readOnly, ...props },
		ref
	) => {
		const innerRef = useRef<HTMLTextAreaElement | null>(null);
		const [filled, setFilled] = useFilled(() => innerRef.current?.value ?? "");
		const showClear = !disabled && !readOnly && filled;

		return (
			<div className="relative w-full">
				<textarea
					ref={(node) => {
						innerRef.current = node;
						assignRef(ref, node);
					}}
					disabled={disabled}
					readOnly={readOnly}
					{...(value !== undefined ? { value } : { defaultValue })}
					{...props}
					onChange={(event) => {
						setFilled(event.target.value.length > 0);
						onChange?.(event);
					}}
					className={cn(
						"w-full rounded-lg border border-slate-200 bg-white p-3",
						className,
						showClear && "pr-10"
					)}
				/>
				{showClear ? (
					<button
						type="button"
						aria-label="Clear"
						onClick={() => {
							const area = innerRef.current;
							if (!area) return;
							setNativeValue(area, "");
							setFilled(false);
							area.focus();
						}}
						className={cn(clearButtonClass, "right-3 top-3")}
					>
						×
					</button>
				) : null}
			</div>
		);
	}
);

FieldTextarea.displayName = "FieldTextarea";

export { FieldTextarea };
export default FieldInput;
