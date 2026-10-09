"use client";

import FieldInput from "@/components/form/FieldInput";
import InputWrapper from "@/components/form/InputWrapper";
import { cn } from "@/lib/frontend/helper";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type Tag = { id: string; name: string };

type TagForm = { name: string };

const fieldClass =
	"dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] [color-scheme:dark]";

const textButtonClass =
	"rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const Tags = () => {
	const [tags, setTags] = useState<Tag[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [created, setCreated] = useState(false);
	const { handleSubmit, register, reset } = useForm<TagForm>();
	const [saving, setSaving] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [editName, setEditName] = useState("");
	const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
	const [rowError, setRowError] = useState<string | null>(null);

	const loadTags = useCallback(async () => {
		try {
			const res = await fetch("/api/tag", { credentials: "include" });
			const data = await res.json();
			if (!res.ok || !Array.isArray(data?.tags)) return;
			setTags(data.tags);
		} catch (loadError) {
			console.log(loadError);
		}
	}, []);

	useEffect(() => {
		loadTags();
	}, [loadTags]);

	const onCreate = useCallback(
		async (form: TagForm) => {
			setSaving(true);
			setError(null);
			setCreated(false);
			try {
				const res = await fetch("/api/tag", {
					method: "POST",
					credentials: "include",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ name: form.name }),
				});
				const data = await res.json();
				if (!res.ok) {
					setError(data?.error ?? "Could not create tag");
					return;
				}
				setTags((current) =>
					[...current, { id: data.id, name: data.name }].sort((a, b) =>
						a.name.localeCompare(b.name)
					)
				);
				setCreated(true);
				reset({ name: "" });
			} catch (createError) {
				console.log(createError);
				setError("Could not create tag");
			} finally {
				setSaving(false);
			}
		},
		[reset]
	);

	const onUpdate = useCallback(
		async (id: string) => {
			setSaving(true);
			setRowError(null);
			try {
				const res = await fetch(`/api/tag/${id}`, {
					method: "PATCH",
					credentials: "include",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ name: editName }),
				});
				const data = await res.json();
				if (!res.ok) {
					setRowError(data?.error ?? "Could not update tag");
					return;
				}
				setTags((current) =>
					current
						.map((tag) =>
							tag.id === id ? { id: data.id, name: data.name } : tag
						)
						.sort((a, b) => a.name.localeCompare(b.name))
				);
				setEditingId(null);
				setEditName("");
			} catch (updateError) {
				console.log(updateError);
				setRowError("Could not update tag");
			} finally {
				setSaving(false);
			}
		},
		[editName]
	);

	const onDelete = useCallback(async (id: string) => {
		setSaving(true);
		setRowError(null);
		try {
			const res = await fetch(`/api/tag/${id}`, {
				method: "DELETE",
				credentials: "include",
			});
			const data = await res.json();
			if (!res.ok) {
				setRowError(data?.error ?? "Could not delete tag");
				return;
			}
			setTags((current) => current.filter((tag) => tag.id !== id));
			setConfirmDeleteId(null);
		} catch (deleteError) {
			console.log(deleteError);
			setRowError("Could not delete tag");
		} finally {
			setSaving(false);
		}
	}, []);

	return (
		<section className="min-w-0 max-w-xl flex-1">
			<h3 className="text-xl font-medium tracking-normal text-zinc-100">Tags</h3>
			<p className="mt-3 text-zinc-400">Create a tag and save it.</p>
			<form
				onSubmit={handleSubmit(onCreate)}
				className="mt-8 flex flex-col gap-6"
			>
				<InputWrapper label="Name">
					<FieldInput
						type="text"
						className={cn(fieldClass)}
						placeholder="Tag name"
						{...register("name", { required: true })}
					/>
				</InputWrapper>
				{error ? <p className="text-sm text-red-400">{error}</p> : null}
				{created ? <p className="text-sm text-zinc-400">Tag created.</p> : null}
				<button
					type="submit"
					disabled={saving}
					className={`${textButtonClass} self-start text-[#8b7cff]`}
				>
					{saving ? "Saving" : "Create tag"}
				</button>
			</form>

			{tags.length > 0 ? (
				<ul className="mt-10 max-h-80 overflow-y-auto border-t border-zinc-800">
					{tags.map((tag) => (
						<li
							key={tag.id}
							className="border-b border-zinc-800 py-4 text-zinc-100"
						>
							{confirmDeleteId === tag.id ? (
								<div className="flex flex-col items-start gap-3">
									<p className="text-sm text-zinc-400">Delete this tag?</p>
									<div className="flex items-center gap-6">
										<button
											type="button"
											disabled={saving}
											onClick={() => setConfirmDeleteId(null)}
											className={`${textButtonClass} text-zinc-400 hover:text-zinc-100`}
										>
											Cancel
										</button>
										<button
											type="button"
											disabled={saving}
											onClick={() => onDelete(tag.id)}
											className={`${textButtonClass} text-red-400 hover:text-red-100`}
										>
											Confirm delete
										</button>
									</div>
								</div>
							) : editingId === tag.id ? (
								<form
									onSubmit={(event) => {
										event.preventDefault();
										onUpdate(tag.id);
									}}
									className="flex flex-col items-start gap-4"
								>
									<FieldInput
										type="text"
										value={editName}
										onChange={(event) => setEditName(event.target.value)}
										className={cn(fieldClass)}
										aria-label="Tag name"
									/>
									<div className="flex items-center gap-6">
										<button
											type="submit"
											disabled={saving}
											className={`${textButtonClass} text-[#8b7cff]`}
										>
											Save
										</button>
										<button
											type="button"
											disabled={saving}
											onClick={() => {
												setEditingId(null);
												setRowError(null);
											}}
											className={`${textButtonClass} text-zinc-400 hover:text-zinc-100`}
										>
											Cancel
										</button>
									</div>
								</form>
							) : (
								<div className="flex flex-col items-start gap-3 sm:flex-row sm:items-baseline sm:justify-between">
									<span className="break-all">{tag.name}</span>
									<div className="flex items-center gap-6">
										<button
											type="button"
											onClick={() => {
												setEditingId(tag.id);
												setEditName(tag.name);
												setConfirmDeleteId(null);
												setRowError(null);
											}}
											className={`${textButtonClass} text-[#8b7cff]`}
										>
											Edit
										</button>
										<button
											type="button"
											onClick={() => {
												setConfirmDeleteId(tag.id);
												setEditingId(null);
												setRowError(null);
											}}
											className={`${textButtonClass} text-red-400 hover:text-red-100`}
										>
											Delete
										</button>
									</div>
								</div>
							)}
							{rowError &&
							(editingId === tag.id || confirmDeleteId === tag.id) ? (
								<p className="mt-3 text-sm text-red-400">{rowError}</p>
							) : null}
						</li>
					))}
				</ul>
			) : (
				<p className="mt-10 border-t border-zinc-800 py-6 text-zinc-400">
					No tags yet.
				</p>
			)}
		</section>
	);
};

export default Tags;
