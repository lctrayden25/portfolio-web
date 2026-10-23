"use client";

import FieldInput, { FieldTextarea } from "@/components/form/FieldInput";
import SiteModal, { siteModalCloseClass } from "@/components/layout/SiteModal";
import { sendEmail } from "@/lib/backend/mutation/emailAction";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const inputClass =
    "dark-field w-full rounded-none border-0 border-b border-[#8b7cff]/35 bg-transparent px-0 py-3 text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] focus:ring-0";

const fieldClass =
    "dark-field min-h-36 w-full resize-y rounded-none border-0 border-b border-[#8b7cff]/35 bg-transparent px-0 py-3 text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] focus:ring-0";

const actionClass =
    "inline-flex items-center border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd] disabled:cursor-not-allowed disabled:opacity-40";

type ContactForm = {
    fromEmail: string;
    subject: string;
    message: string;
};

type ContactEmailTemplateProps = {
    open: boolean;
    onClose: () => void;
    toEmail?: string;
};

export default function ContactEmailTemplate({
    open,
    onClose,
    // toEmail,
}: ContactEmailTemplateProps) {
    const [notice, setNotice] = useState<string | null>(null);
    const [sent, setSent] = useState(false);
    const [shown, setShown] = useState(false);
    const closeTimer = useRef<number | null>(null);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactForm>({
        defaultValues: { fromEmail: "", subject: "", message: "" },
    });

    useEffect(() => {
        if (!open) {
            setShown(false);
            return;
        }
        setNotice(null);
        setSent(false);
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reduceMotion) {
            setShown(true);
            return;
        }
        setShown(false);
        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => setShown(true));
        });
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !isSubmitting) onClose();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [isSubmitting, onClose, open]);

    const close = () => {
        if (isSubmitting) return;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        setShown(false);
        if (closeTimer.current) window.clearTimeout(closeTimer.current);
        closeTimer.current = window.setTimeout(
            () => {
                reset();
                setNotice(null);
                setSent(false);
                onClose();
                closeTimer.current = null;
            },
            reduceMotion ? 0 : 200
        );
    };

    const onSubmit = async (values: ContactForm) => {
        setNotice(null);
        // if (!toEmail) {
        //     setNotice("Could not send the message. Try again.");
        //     return;
        // }
        try {
            const sent = await sendEmail(
                values.fromEmail.trim(),
                // toEmail,
                values.subject.trim(),
                values.message.trim(),
            );
            if (!sent) {
                setNotice("Could not send the message. Try again.");
                return;
            }
            setSent(true);
            reset();
        } catch (error) {
            console.error(error);
            setNotice(error instanceof Error ? error.message : "Could not send the message. Try again.");
        }
    };

    const fieldError =
        errors.fromEmail?.message ||
        errors.subject?.message ||
        errors.message?.message ||
        null;

    return (
        <SiteModal
            open={open}
            shown={shown}
            onClose={close}
            labelledBy="contact-email-title"
            panelClassName="max-w-lg md:max-w-2xl"
        >
            <div className="flex items-start justify-between gap-6">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
                        Contact
                    </p>
                    <h3 id="contact-email-title" className="mt-3 text-2xl text-zinc-100">
                        Send a message
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                        {sent
                            ? "Your note is on its way."
                            : "Leave your email and a short note. I will get back to you."}
                    </p>
                </div>
                <button type="button" className={siteModalCloseClass} onClick={close}>
                    Close
                </button>
            </div>

            {sent ? (
                <SentMail />
            ) : (
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="mt-10 flex flex-col gap-8"
                >
                    <label className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-[0.18em] text-[#8b7cff]/80">
                            Your email
                        </span>
                        <FieldInput
                            type="email"
                            className={inputClass}
                            maxLength={140}
                            autoComplete="email"
                            placeholder="you@example.com"
                            disabled={isSubmitting}
                            {...register("fromEmail", {
                                required: "Enter a valid email address.",
                                maxLength: {
                                    value: 140,
                                    message: "Enter a valid email address.",
                                },
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address.",
                                },
                                onChange: () => {
                                    if (notice) setNotice(null);
                                },
                            })}
                        />
                    </label>
                    <label className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-[0.18em] text-[#8b7cff]/80">
                            Subject
                        </span>
                        <FieldInput
                            type="text"
                            className={inputClass}
                            maxLength={140}
                            placeholder="What is this about?"
                            disabled={isSubmitting}
                            {...register("subject", {
                                required: "Add a subject.",
                                maxLength: {
                                    value: 140,
                                    message: "That subject is too long.",
                                },
                                validate: (value) =>
                                    value.trim().length > 0 || "Add a subject.",
                                onChange: () => {
                                    if (notice) setNotice(null);
                                },
                            })}
                        />
                    </label>
                    <label className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-[0.18em] text-[#8b7cff]/80">
                            Message
                        </span>
                        <FieldTextarea
                            className={fieldClass}
                            rows={6}
                            maxLength={2000}
                            placeholder="Write your message here..."
                            disabled={isSubmitting}
                            {...register("message", {
                                required: "Write a short message first.",
                                maxLength: {
                                    value: 2000,
                                    message: "That message is too long.",
                                },
                                validate: (value) =>
                                    value.trim().length > 0 || "Write a short message first.",
                                onChange: () => {
                                    if (notice) setNotice(null);
                                },
                            })}
                        />
                    </label>

                    {fieldError || notice ? (
                        <p className="text-sm text-red-400">{fieldError || notice}</p>
                    ) : null}

                    <button
                        type="submit"
                        className={`${actionClass} self-start`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Sending" : "Submit"}
                    </button>
                </form>
            )}
        </SiteModal>
    );
}

function SentMail() {
    return (
        <div className="sent-mail" role="status" aria-live="polite">
            <svg className="sent-mail-svg" viewBox="24 46 112 56" aria-hidden="true">
                <g className="sent-mail-flight">
                    <g className="sent-mail-letter">
                        <rect x="46" y="20" width="68" height="36" />
                        <path d="M56 32 H100 M56 40 H88" />
                    </g>
                    <path className="sent-mail-body" d="M28 50 H132 V98 H28 Z" />
                    <path className="sent-mail-fold" d="M28 50 L80 82 L132 50" />
                    <path className="sent-mail-flap" d="M28 50 L80 22 L132 50" />
                </g>
            </svg>
            <p className="sent-mail-copy">Message sent.</p>
        </div>
    );
}
