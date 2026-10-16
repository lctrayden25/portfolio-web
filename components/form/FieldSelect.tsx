"use client";

import Select, {
	type GroupBase,
	type Props as SelectProps,
	type StylesConfig,
} from "react-select";

export type FieldSelectOption<Value extends string = string> = {
	value: Value;
	label: string;
};

const darkSelectStyles = {
	control: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#0e1016",
		border: "1px solid #27272a",
		borderRadius: 0,
		boxShadow: "none",
		minHeight: "48px",
	}),
	input: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
	}),
	menu: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#0e1016",
		border: "1px solid #27272a",
		borderRadius: 0,
	}),
	option: (
		baseStyles: Record<string, unknown>,
		state: { isFocused: boolean }
	) => ({
		...baseStyles,
		backgroundColor: state.isFocused ? "#18181b" : "#0e1016",
		color: "#f4f4f5",
	}),
	placeholder: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#71717a",
	}),
	multiValue: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		backgroundColor: "#27272a",
		borderRadius: 0,
	}),
	multiValueLabel: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
	}),
	multiValueRemove: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#a1a1aa",
	}),
	singleValue: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#f4f4f5",
	}),
	indicatorSeparator: () => ({ display: "none" }),
	dropdownIndicator: (baseStyles: Record<string, unknown>) => ({
		...baseStyles,
		color: "#a1a1aa",
	}),
};

export default function FieldSelect<
	Option extends FieldSelectOption,
	IsMulti extends boolean = false,
	Group extends GroupBase<Option> = GroupBase<Option>,
>(props: SelectProps<Option, IsMulti, Group>) {
	return (
		<Select<Option, IsMulti, Group>
			placeholder=""
			{...props}
			styles={
				{
					...darkSelectStyles,
					...props.styles,
				} as StylesConfig<Option, IsMulti, Group>
			}
		/>
	);
}
