"use client";

import DeleteConfirmButton from "@/components/DeleteConfirmButton";
import FieldInput from "@/components/form/FieldInput";
import FieldSelect, {
    type FieldSelectOption,
} from "@/components/form/FieldSelect";
import InputWrapper from "@/components/form/InputWrapper";
import {
    getIconComponent,
    searchPackIcons,
    type IconPackId,
} from "@/lib/frontend/helper/iconPacks";
import { cn } from "@/lib/frontend/helper";
import { iconPackOptions, isIconPackId } from "@/lib/shared/iconPacks";
import type { IconItem } from "@/lib/backend/query/iconQuery";
import { useCallback, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";

type IconForm = {
    name: string;
    pack: IconPackId;
    icon: string;
};

type CreateForm = IconForm & { query: string };

type Editor = {
    id: string;
    form: IconForm;
    search: string;
    error: string | null;
};

type RequestStatus = {
    busy: boolean;
    error: string | null;
    created: boolean;
};

const fieldClass =
    "dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] [color-scheme:dark]";

const textButtonClass =
    "rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const packOptions: FieldSelectOption<IconPackId>[] = iconPackOptions;

function IconPreview({ pack, icon }: { pack: string; icon: string }) {
    const Component = getIconComponent(pack, icon);
    if (!Component) {
        return (
            <span className="inline-flex h-5 w-5 items-center justify-center text-xs text-zinc-600">
                —
            </span>
        );
    }
    return <Component className="h-5 w-5 shrink-0 text-zinc-300" />;
}

const Icons = ({ initialIcons = [] }: { initialIcons?: IconItem[] }) => {
    const [icons, setIcons] = useState<IconItem[]>(initialIcons);
    const [status, setStatus] = useState<RequestStatus>({
        busy: false,
        error: null,
        created: false,
    });
    const [editor, setEditor] = useState<Editor | null>(null);

    const { handleSubmit, register, reset, control, watch, setValue } =
        useForm<CreateForm>({
            defaultValues: { name: "", pack: "si", icon: "", query: "" },
        });

    const pack = watch("pack");
    const icon = watch("icon");
    const browserQuery = watch("query");
    const browserIcons = useMemo(
        () => (isIconPackId(pack) ? searchPackIcons(pack, browserQuery) : []),
        [pack, browserQuery]
    );
    const editBrowserIcons = useMemo(() => {
        if (!editor || !isIconPackId(editor.form.pack)) return [];
        return searchPackIcons(editor.form.pack, editor.search);
    }, [editor]);

    const sortIcons = (list: IconItem[]) =>
        [...list].sort((a, b) => a.name.localeCompare(b.name));

    const onCreate = useCallback(
        async (form: CreateForm) => {
            setStatus({ busy: true, error: null, created: false });
            if (!getIconComponent(form.pack, form.icon)) {
                setStatus({
                    busy: false,
                    error: "That icon was not found in the selected pack",
                    created: false,
                });
                return;
            }
            try {
                const res = await fetch("/api/icon", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: form.name,
                        pack: form.pack,
                        icon: form.icon,
                    }),
                });
                const data = await res.json();
                if (!res.ok) {
                    setStatus({
                        busy: false,
                        error: data?.error ?? "Could not create icon",
                        created: false,
                    });
                    return;
                }
                setIcons((current) =>
                    sortIcons([
                        ...current,
                        {
                            id: data.id,
                            name: data.name,
                            pack: data.pack,
                            icon: data.icon,
                        },
                    ])
                );
                setStatus({ busy: false, error: null, created: true });
                reset({ name: "", pack: form.pack, icon: "", query: "" });
            } catch (createError) {
                console.log(createError);
                setStatus({
                    busy: false,
                    error: "Could not create icon",
                    created: false,
                });
            } finally {
                setStatus((current) => ({ ...current, busy: false }));
            }
        },
        [reset]
    );

    const onUpdate = useCallback(
        async (id: string) => {
            if (!editor || editor.id !== id) return;
            const form = editor.form;
            setStatus((current) => ({ ...current, busy: true }));
            setEditor((current) => (current ? { ...current, error: null } : current));
            if (!getIconComponent(form.pack, form.icon)) {
                setEditor((current) =>
                    current
                        ? {
                            ...current,
                            error: "That icon was not found in the selected pack",
                        }
                        : current
                );
                setStatus((current) => ({ ...current, busy: false }));
                return;
            }
            try {
                const res = await fetch(`/api/icon/${id}`, {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                });
                const data = await res.json();
                if (!res.ok) {
                    setEditor((current) =>
                        current
                            ? { ...current, error: data?.error ?? "Could not update icon" }
                            : current
                    );
                    return;
                }
                setIcons((current) =>
                    sortIcons(
                        current.map((item) =>
                            item.id === id
                                ? {
                                    id: data.id,
                                    name: data.name,
                                    pack: data.pack,
                                    icon: data.icon,
                                }
                                : item
                        )
                    )
                );
                setEditor(null);
            } catch (updateError) {
                console.log(updateError);
                setEditor((current) =>
                    current ? { ...current, error: "Could not update icon" } : current
                );
            } finally {
                setStatus((current) => ({ ...current, busy: false }));
            }
        },
        [editor]
    );

    const onDelete = useCallback(async (id: string) => {
        setStatus((current) => ({ ...current, busy: true }));
        setEditor((current) => (current ? { ...current, error: null } : current));
        try {
            const res = await fetch(`/api/icon/${id}`, {
                method: "DELETE",
                credentials: "include",
            });
            const data = await res.json();
            if (!res.ok) {
                return { error: data?.error ?? "Could not delete icon" };
            }
            setIcons((current) => current.filter((item) => item.id !== id));
            setEditor((current) => (current?.id === id ? null : current));
        } catch (deleteError) {
            console.log(deleteError);
            return { error: "Could not delete icon" };
        } finally {
            setStatus((current) => ({ ...current, busy: false }));
        }
    }, []);

    return (
        <section className="min-w-0 max-w-3xl flex-1">
            <h3 className="text-xl font-medium tracking-normal text-zinc-100">
                Icons
            </h3>
            <p className="mt-3 text-zinc-400">
                Browse a pack, pick an icon, and save it for skills.
            </p>

            <form
                onSubmit={handleSubmit(onCreate)}
                className="mt-8 flex flex-col gap-6"
            >
                <InputWrapper label="Name">
                    <FieldInput
                        type="text"
                        className={cn(fieldClass)}
                        placeholder="TypeScript"
                        {...register("name", { required: true })}
                    />
                </InputWrapper>

                <InputWrapper label="Pack">
                    <Controller
                        control={control}
                        name="pack"
                        render={({ field }) => (
                            <FieldSelect
                                options={packOptions}
                                value={packOptions.find((option) => option.value === field.value)}
                                onChange={(selected: FieldSelectOption<IconPackId> | null) => {
                                    const next = selected?.value ?? "si";
                                    field.onChange(next);
                                    setValue("icon", "");
                                    setValue("query", "");
                                }}
                                isSearchable={false}
                                isDisabled={status.busy}
                            />
                        )}
                    />
                </InputWrapper>

                <InputWrapper label="Icon">
                    <div className="flex items-center gap-3">
                        <FieldInput
                            type="text"
                            className={cn(fieldClass, "flex-1 disabled:cursor-not-allowed disabled:text-white")}
                            placeholder="SiTypescript"
                            {...register("icon", { required: true })}
                            disabled
                        />
                        <IconPreview pack={pack} icon={icon} />
                    </div>
                </InputWrapper>

                <div className="border border-zinc-800 bg-[#0e1016] p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                            Browse {pack}
                        </p>
                        <FieldInput
                            type="search"
                            placeholder="Search icons"
                            className={cn(fieldClass, "sm:max-w-xs")}
                            aria-label="Search icons"
                            {...register("query")}
                        />
                    </div>
                    <ul className="mt-4 grid max-h-56 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6 md:grid-cols-8">
                        {browserIcons.map((name) => {
                            const selected = icon === name;
                            return (
                                <li key={name}>
                                    <button
                                        type="button"
                                        title={name}
                                        onClick={() => setValue("icon", name, { shouldDirty: true })}
                                        className={[
                                            "flex h-12 w-full items-center justify-center border",
                                            selected
                                                ? "border-[#8b7cff] bg-[#18181b] text-[#8b7cff]"
                                                : "border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-zinc-100",
                                        ].join(" ")}
                                    >
                                        <IconPreview pack={pack} icon={name} />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                    {browserIcons.length === 0 ? (
                        <p className="mt-4 text-sm text-zinc-500">No icons match.</p>
                    ) : null}
                </div>

                {status.error ? (
                    <p className="text-sm text-red-400">{status.error}</p>
                ) : null}
                {status.created ? (
                    <p className="text-sm text-zinc-400">Icon created.</p>
                ) : null}
                <button
                    type="submit"
                    disabled={status.busy}
                    className={`${textButtonClass} self-start text-[#8b7cff]`}
                >
                    {status.busy ? "Saving" : "Create icon"}
                </button>
            </form>

            {icons.length > 0 ? (
                <ul className="mt-10 max-h-96 overflow-y-auto border-t border-zinc-800">
                    {icons.map((item) => (
                        <li
                            key={item.id}
                            className="group border-b border-zinc-800 py-4 text-zinc-100"
                        >
                            {editor && editor.id === item.id ? (
                                <form
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        onUpdate(item.id);
                                    }}
                                    className="flex flex-col gap-4"
                                >
                                    <FieldInput
                                        type="text"
                                        value={editor.form.name}
                                        onChange={(event) =>
                                            setEditor((current) =>
                                                current
                                                    ? {
                                                        ...current,
                                                        form: {
                                                            ...current.form,
                                                            name: event.target.value,
                                                        },
                                                    }
                                                    : current
                                            )
                                        }
                                        className={cn(fieldClass)}
                                        aria-label="Icon name"
                                    />
                                    <FieldSelect
                                        options={packOptions}
                                        value={packOptions.find(
                                            (option) => option.value === editor.form.pack
                                        )}
                                        onChange={(
                                            selected: FieldSelectOption<IconPackId> | null
                                        ) => {
                                            const next = selected?.value ?? "si";
                                            setEditor((current) =>
                                                current
                                                    ? {
                                                        ...current,
                                                        search: "",
                                                        form: {
                                                            ...current.form,
                                                            pack: next,
                                                            icon: "",
                                                        },
                                                    }
                                                    : current
                                            );
                                        }}
                                        isSearchable={false}
                                        isDisabled={status.busy}
                                    />
                                    <div className="flex items-center gap-3">
                                        <FieldInput
                                            type="text"
                                            value={editor.form.icon}
                                            onChange={(event) =>
                                                setEditor((current) =>
                                                    current
                                                        ? {
                                                            ...current,
                                                            form: {
                                                                ...current.form,
                                                                icon: event.target.value,
                                                            },
                                                        }
                                                        : current
                                                )
                                            }
                                            disabled
                                            className={cn(fieldClass, "flex-1 disabled:cursor-not-allowed disabled:text-white")}
                                            aria-label="Icon export"
                                        />
                                        <IconPreview
                                            pack={editor.form.pack}
                                            icon={editor.form.icon}
                                        />
                                    </div>
                                    <div className="border border-zinc-800 bg-[#0e1016] p-3">
                                        <FieldInput
                                            type="search"
                                            value={editor.search}
                                            onChange={(event) =>
                                                setEditor((current) =>
                                                    current
                                                        ? { ...current, search: event.target.value }
                                                        : current
                                                )
                                            }
                                            placeholder="Search icons"
                                            className={cn(fieldClass)}
                                            aria-label="Search icons while editing"
                                        />
                                        <ul className="mt-3 grid max-h-40 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6">
                                            {editBrowserIcons.map((name) => (
                                                <li key={name}>
                                                    <button
                                                        type="button"
                                                        title={name}
                                                        onClick={() =>
                                                            setEditor((current) =>
                                                                current
                                                                    ? {
                                                                        ...current,
                                                                        form: {
                                                                            ...current.form,
                                                                            icon: name,
                                                                        },
                                                                    }
                                                                    : current
                                                            )
                                                        }
                                                        className={[
                                                            "flex h-10 w-full items-center justify-center border",
                                                            editor.form.icon === name
                                                                ? "border-[#8b7cff] bg-[#18181b] text-[#8b7cff]"
                                                                : "border-zinc-800 text-zinc-300 hover:border-zinc-600",
                                                        ].join(" ")}
                                                    >
                                                        <IconPreview
                                                            pack={editor.form.pack}
                                                            icon={name}
                                                        />
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <button
                                            type="submit"
                                            disabled={status.busy}
                                            className={`${textButtonClass} text-[#8b7cff]`}
                                        >
                                            Save
                                        </button>
                                        <button
                                            type="button"
                                            disabled={status.busy}
                                            onClick={() => setEditor(null)}
                                            className={`${textButtonClass} text-zinc-400 hover:text-zinc-100`}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="flex items-center justify-between gap-6">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <IconPreview pack={item.pack} icon={item.icon} />
                                        <div className="min-w-0">
                                            <p className="break-all">{item.name}</p>
                                            <p className="mt-1 text-xs text-zinc-500">
                                                {item.pack}/{item.icon}
                                            </p>
                                        </div>
                                    </div>
                                    <div
                                        className={[
                                            "shrink-0 transition-opacity duration-200",
                                            "[@media(hover:hover)_and_(pointer:fine)]:opacity-0",
                                            "[@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100",
                                            "[@media(hover:hover)_and_(pointer:fine)]:group-focus-within:opacity-100",
                                            "[@media(hover:hover)_and_(pointer:fine)]:has-[[data-confirming]]:opacity-100",
                                        ].join(" ")}
                                    >
                                        <DeleteConfirmButton
                                            message="Delete this icon?"
                                            size="sm"
                                            disabled={status.busy}
                                            onBeginConfirm={() => setEditor(null)}
                                            idleActions={
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditor({
                                                            id: item.id,
                                                            search: "",
                                                            error: null,
                                                            form: {
                                                                name: item.name,
                                                                pack: isIconPackId(item.pack)
                                                                    ? item.pack
                                                                    : "si",
                                                                icon: item.icon,
                                                            },
                                                        });
                                                    }}
                                                    className={`${textButtonClass} text-[#8b7cff]`}
                                                >
                                                    Edit
                                                </button>
                                            }
                                            onConfirm={() => onDelete(item.id)}
                                        />
                                    </div>
                                </div>
                            )}
                            {editor?.id === item.id && editor.error ? (
                                <p className="mt-3 text-sm text-red-400">{editor.error}</p>
                            ) : null}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-10 border-t border-zinc-800 py-6 text-zinc-400">
                    No icons yet.
                </p>
            )}
        </section>
    );
};

export default Icons;
