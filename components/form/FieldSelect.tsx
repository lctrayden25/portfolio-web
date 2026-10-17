"use client";

import {
	DndContext,
	PointerSensor,
	closestCorners,
	useSensor,
	useSensors,
	type DragEndEvent,
} from "@dnd-kit/core";
import {
	SortableContext,
	arrayMove,
	rectSortingStrategy,
	useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { type MouseEvent, type PointerEvent as ReactPointerEvent, type ReactElement } from "react";
import Select, {
	components,
	type GroupBase,
	type MultiValueProps,
	type MultiValueRemoveProps,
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
		cursor: "grab",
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

function isStringList(value: unknown): value is readonly string[] {
	return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function orderedOptions<Option extends FieldSelectOption>(
	options: ReadonlyArray<Option | GroupBase<Option>> | undefined,
	selected: readonly string[]
) {
	const flat = (options ?? []).flatMap((option) =>
		"options" in option ? option.options : [option]
	);
	const byValue = new Map(flat.map((option) => [option.value, option]));
	return selected.flatMap((value) => {
		const option = byValue.get(value);
		return option ? [option] : [];
	});
}

function SortableMultiValue<
	Option extends FieldSelectOption,
	Group extends GroupBase<Option>,
>(props: MultiValueProps<Option, true, Group>) {
	const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
		id: props.data.value,
	});
	const MultiValue = components.MultiValue as (
		props: MultiValueProps<Option, true, Group>
	) => ReactElement;
	const innerProps = props.innerProps ?? {};
	const onMouseDown = (event: MouseEvent<HTMLDivElement>) => {
		event.preventDefault();
		event.stopPropagation();
	};
	return (
		<div
			ref={setNodeRef}
			style={{
				display: "inline-flex",
				transform: CSS.Translate.toString(transform),
				transition,
				touchAction: "none",
			}}
			{...attributes}
			{...listeners}
		>
			<MultiValue
				{...props}
				innerProps={{
					...innerProps,
					onMouseDown,
				}}
			/>
		</div>
	);
}

function SortableMultiValueRemove<
	Option extends FieldSelectOption,
	Group extends GroupBase<Option>,
>(props: MultiValueRemoveProps<Option, true, Group>) {
	const Remove = components.MultiValueRemove as (
		props: MultiValueRemoveProps<Option, true, Group>
	) => ReactElement;
	const innerProps = props.innerProps ?? {};
	const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
		event.stopPropagation();
		innerProps.onPointerDown?.(event);
	};
	return (
		<Remove
			{...props}
			innerProps={{
				...innerProps,
				onPointerDown,
			}}
		/>
	);
}

type FieldSelectProps<
	Option extends FieldSelectOption,
	IsMulti extends boolean,
	Group extends GroupBase<Option>,
> = Omit<SelectProps<Option, IsMulti, Group>, "value"> & {
	value?: SelectProps<Option, IsMulti, Group>["value"] | readonly string[];
};

export default function FieldSelect<
	Option extends FieldSelectOption,
	IsMulti extends boolean = false,
	Group extends GroupBase<Option> = GroupBase<Option>,
>(props: FieldSelectProps<Option, IsMulti, Group>) {
	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
	);
	const value = isStringList(props.value)
		? orderedOptions(props.options, props.value)
		: props.value;
	const selected = (Array.isArray(value) ? value : []) as Option[];
	const onDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over || active.id === over.id) return;
		const oldIndex = selected.findIndex((option) => option.value === active.id);
		const newIndex = selected.findIndex((option) => option.value === over.id);
		if (oldIndex < 0 || newIndex < 0) return;
		const next = arrayMove(selected, oldIndex, newIndex);
		props.onChange?.(next, {
			action: "select-option",
			option: next[newIndex],
			name: props.name,
		});
	};
	const select = (
		<Select<Option, IsMulti, Group>
			placeholder=""
			{...props}
			value={value}
			components={{
				...props.components,
				...(props.isMulti
					? {
						MultiValue: SortableMultiValue as NonNullable<
							SelectProps<Option, IsMulti, Group>["components"]
						>["MultiValue"],
						MultiValueRemove: SortableMultiValueRemove as NonNullable<
							SelectProps<Option, IsMulti, Group>["components"]
						>["MultiValueRemove"],
					}
					: {}),
			}}
			styles={
				{
					...darkSelectStyles,
					...props.styles,
				} as StylesConfig<Option, IsMulti, Group>
			}
		/>
	);

	if (!props.isMulti) return select;

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCorners}
			onDragEnd={onDragEnd}
		>
			<SortableContext
				items={selected.map((option) => option.value)}
				strategy={rectSortingStrategy}
			>
				{select}
			</SortableContext>
		</DndContext>
	);
}
