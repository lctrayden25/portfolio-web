import React from "react";

type InputProps = React.DetailedHTMLProps<
	React.InputHTMLAttributes<HTMLInputElement>,
	HTMLInputElement
>;

const FieldInput = React.forwardRef<HTMLInputElement, InputProps>(
	(props, ref) => (
		<input
			ref={ref}
			{...props}
			className="w-full p-3 rounded-lg border border-slate-200 bg-white"
		/>
	)
);

FieldInput.displayName = "Input";

export default FieldInput;
