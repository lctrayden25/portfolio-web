import { cn } from "@/lib/frontend/helper";
import React from "react";

type InputProps = React.DetailedHTMLProps<
	React.InputHTMLAttributes<HTMLInputElement>,
	HTMLInputElement
>;

const FieldInput = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, ...props }, ref) => {
		return (
			<input
				ref={ref}
				{...props}
				className={cn(
					"w-full rounded-lg border border-slate-200 bg-white p-3",
					className
				)}
			/>
		);
	}
);

FieldInput.displayName = "FieldInput";

export default FieldInput;
