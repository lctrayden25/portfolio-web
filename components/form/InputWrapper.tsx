type InputWrapperProps = {
	label: string;
	children?: React.ReactNode;
};

const InputWrapper = ({ label, children }: InputWrapperProps) => {
	return (
		<div className="flex w-full flex-col gap-2">
			<label className="text-xs uppercase tracking-[0.18em] text-zinc-400">
				{label}
			</label>
			{children}
		</div>
	);
};

export default InputWrapper;
