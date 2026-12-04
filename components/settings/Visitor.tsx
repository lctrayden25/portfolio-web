"use client";

import DeleteConfirmButton from "@/components/DeleteConfirmButton";
import { FieldTextarea } from "@/components/form/FieldInput";
import FieldSelect, {
    type FieldSelectOption,
} from "@/components/form/FieldSelect";
import InputWrapper from "@/components/form/InputWrapper";
import {
    deleteVisitorToken,
    dismissVisitorToken,
    generateVisitorTokenUrl,
    type VisitorData,
} from "@/lib/backend/mutation/visitorAction";
import { VisitorType } from "@/lib/backend/type/enum";
import { formatDateTime } from "@/lib/shared";
import { useState } from "react";
import { AiOutlineLink } from "react-icons/ai";

const actionClass =
    "inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#8b7cff]/40 disabled:hover:bg-transparent disabled:hover:text-[#8b7cff]";

const fieldClass =
    "dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] [color-scheme:dark]";

const textButtonClass =
    "rounded-none bg-transparent bg-none p-0 text-xs uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

type VisitorTypeOption = FieldSelectOption<VisitorType>;

const visitorTypeOptions: VisitorTypeOption[] = [
    { value: VisitorType.TESTER, label: "Tester" },
    { value: VisitorType.VISITOR, label: "Visitor" },
];

function visitorTypeLabel(type: VisitorType) {
    return visitorTypeOptions.find((option) => option.value === type)?.label ?? type;
}

function visitorStatus(visitor: VisitorData) {
    if (visitor.usedAt) return { label: "Used", tone: "text-zinc-500" as const };
    if (visitor.expiresAt && new Date(visitor.expiresAt) < new Date()) {
        return { label: "Expired", tone: "text-red-400" as const };
    }
    return { label: "Active", tone: "text-[#8b7cff]" as const };
}

function isVisitorDismissed(visitor: VisitorData) {
    if (visitor.usedAt) return true;
    if (visitor.expiresAt && new Date(visitor.expiresAt) < new Date()) return true;
    return false;
}

const Visitor = ({
    initialVisitorData,
}: {
    initialVisitorData: VisitorData[] | null;
}) => {
    const [remarks, setRemarks] = useState("");
    const [name, setName] = useState("");
    const [type, setType] = useState<VisitorType | null>(VisitorType.TESTER);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [visitors, setVisitors] = useState<VisitorData[]>(
        initialVisitorData ?? []
    );
    const [copiedToken, setCopiedToken] = useState<string | null>(null);

    const onGenerateVisitorURL = async () => {
        if (!window.location.host || saving) return;
        const trimmedName = name.trim();
        if (!trimmedName) {
            setError("Add a name for this link.");
            return;
        }
        setSaving(true);
        setError(null);
        try {
            const origin = window.location.origin;
            const trimmed = remarks.trim();
            const result = await generateVisitorTokenUrl(
                origin,
                trimmed || null,
                type || undefined,
                trimmedName
            );
            if ("error" in result && result.error) {
                setError(result.error);
                return;
            }
            if ("visitorToken" in result && result.visitorToken) {
                setVisitors((current) => [
                    {
                        visitorToken: result.visitorToken,
                        visitorUrl: result.visitorUrl,
                        expiresAt: result.expiresAt,
                        usedAt: result.usedAt,
                        name: result.name,
                        remarks: result.remarks,
                        type: result.type,
                        createdAt: result.createdAt,
                    },
                    ...current,
                ]);
                setName("");
                setRemarks("");
                setType(null);
            }
        } finally {
            setSaving(false);
        }
    };

    const onCopyUrl = async (visitor: VisitorData) => {
        try {
            await navigator.clipboard.writeText(visitor.visitorUrl);
            setCopiedToken(visitor.visitorToken);
            window.setTimeout(() => {
                setCopiedToken((current) =>
                    current === visitor.visitorToken ? null : current
                );
            }, 1600);
        } catch {
            setError("Could not copy the visitor URL.");
        }
    };

    const onDismissVisitorToken = async (visitor: VisitorData) => {
        if (!visitor.visitorToken) return;
        // if (isVisitorDismissed(visitor) || saving) return;
        if (saving) return;
        setSaving(true);
        setError(null);
        try {
            const result = await dismissVisitorToken(visitor.visitorToken);
            if ("error" in result && result.error) {
                setError(result.error);
                return;
            }
            if (!("usedAt" in result) || !result.usedAt) return;
            setVisitors((current) =>
                current.map((item) =>
                    item.visitorToken === visitor.visitorToken
                        ? {
                            ...item,
                            usedAt: result.usedAt,
                            expiresAt: result.expiresAt,
                        }
                        : item
                )
            );
        } catch {
            setError("Could not dismiss the visitor link.");
        } finally {
            setSaving(false);
        }
    };

    const onDeleteVisitorToken = async (visitor: VisitorData) => {
        if (!visitor.visitorToken) return { error: "Visitor token is required" };
        setSaving(true);
        setError(null);
        try {
            const result = await deleteVisitorToken(visitor.visitorToken);
            if ("error" in result && result.error) {
                return { error: result.error };
            }
            setVisitors((current) =>
                current.filter((v) => v.visitorToken !== visitor.visitorToken)
            );
        } catch {
            return { error: "Could not delete the visitor token." };
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="min-w-0 flex-1">
            <h3 className="text-xl font-medium tracking-normal text-zinc-100">
                Visitor
            </h3>
            <p className="mt-3 text-zinc-400">
                The visitor settings for projects page.
            </p>
            <div className="mt-8 flex flex-col gap-6">
                <InputWrapper label="Type">
                    <FieldSelect
                        options={visitorTypeOptions}
                        value={visitorTypeOptions.find(
                            (option) => option.value === type
                        )}
                        onChange={(selected: VisitorTypeOption | null) =>
                            setType(selected?.value ?? VisitorType.TESTER)
                        }
                        isDisabled={saving}
                        isSearchable={false}
                    />
                </InputWrapper>
                <InputWrapper label="Name">
                    <FieldTextarea
                        className={fieldClass}
                        rows={4}
                        maxLength={500}
                        placeholder="Who is this link for?"
                        value={name}
                        disabled={saving}
                        onChange={(event) => setName(event.target.value)}
                    />
                </InputWrapper>
                <InputWrapper label="Remark">
                    <FieldTextarea
                        className={fieldClass}
                        rows={4}
                        maxLength={500}
                        placeholder="Add some remarks for this link"
                        value={remarks}
                        disabled={saving}
                        onChange={(event) => setRemarks(event.target.value)}
                    />
                </InputWrapper>
                {error ? <p className="text-sm text-red-400">{error}</p> : null}
                <div>
                    <button
                        type="button"
                        className={actionClass}
                        onClick={onGenerateVisitorURL}
                        disabled={saving}
                    >
                        <AiOutlineLink size={14} aria-hidden />
                        {saving ? "Generating" : "Generate visitor URL"}
                    </button>
                </div>
            </div>

            <div className="mt-12">
                <h4 className="text-sm uppercase tracking-[0.18em] text-[#8b7cff]/80">
                    Visitor links
                </h4>
                {visitors.length > 0 ? (
                    <ul className="mt-6 max-h-[28rem] overflow-y-auto border-t border-zinc-800">
                        {visitors.map((visitor) => {
                            const status = visitorStatus(visitor);
                            return (
                                <li
                                    key={visitor.visitorToken}
                                    className="border-b border-zinc-800 py-5"
                                >
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="min-w-0">
                                            <p className="text-zinc-100">
                                                {visitor.name?.trim() || "No name"}
                                            </p>
                                            {visitor.remarks?.trim() ? (
                                                <p className="mt-2 text-sm text-zinc-400">
                                                    {visitor.remarks}
                                                </p>
                                            ) : null}
                                            <p className="mt-2 break-all text-sm text-zinc-500">
                                                {visitor.visitorUrl}
                                            </p>
                                        </div>
                                        <span
                                            className={`shrink-0 text-xs uppercase tracking-[0.18em] ${status.tone}`}
                                        >
                                            {status.label}
                                        </span>
                                    </div>
                                    <dl className="mt-4 grid gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500 sm:grid-cols-2 lg:grid-cols-4">
                                        <div>
                                            <dt className="text-zinc-600">Type</dt>
                                            <dd className="mt-1 normal-case tracking-normal text-zinc-400">
                                                {visitorTypeLabel(visitor.type)}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-zinc-600">Created</dt>
                                            <dd className="mt-1 normal-case tracking-normal text-zinc-400">
                                                {formatDateTime(visitor.createdAt)}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-zinc-600">Expires</dt>
                                            <dd className="mt-1 normal-case tracking-normal text-zinc-400">
                                                {formatDateTime(visitor.expiresAt)}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-zinc-600">Used</dt>
                                            <dd className="mt-1 normal-case tracking-normal text-zinc-400">
                                                {formatDateTime(visitor.usedAt)}
                                            </dd>
                                        </div>
                                    </dl>
                                    <DeleteConfirmButton
                                        className="mt-4"
                                        message="Delete this visitor link?"
                                        disabled={saving}
                                        idleActions={
                                            <>
                                                <button
                                                    type="button"
                                                    className={`${textButtonClass} text-[#8b7cff]`}
                                                    onClick={() => onCopyUrl(visitor)}
                                                >
                                                    {copiedToken === visitor.visitorToken
                                                        ? "Copied"
                                                        : "Copy URL"}
                                                </button>
                                                <button
                                                    type="button"
                                                    className={`${textButtonClass} text-zinc-400 hover:text-zinc-100`}
                                                    disabled={saving}
                                                    onClick={() =>
                                                        onDismissVisitorToken(visitor)
                                                    }
                                                >
                                                    Dismiss
                                                </button>

                                            </>
                                        }
                                        onConfirm={() => onDeleteVisitorToken(visitor)}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p className="mt-6 border-t border-zinc-800 py-6 text-zinc-400">
                        No visitor links yet.
                    </p>
                )}
            </div>
        </section>
    );
};

export default Visitor;
