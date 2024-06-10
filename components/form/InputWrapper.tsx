type InputWrapperProps = {
	label: string;
	children?: React.ReactNode;
};

const InputWrapper = ({ label, children }: InputWrapperProps) => {
	return (
		<div className="flex flex-col gap-2 w-full">
			<label className="dark:text-white">{label}</label>
			{children}
		</div>
	);
};

export default InputWrapper;
