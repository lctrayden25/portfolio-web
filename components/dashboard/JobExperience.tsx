"use client";

import FieldInput, { FieldTextarea } from "@/components/form/FieldInput";
import InputWrapper from "@/components/form/InputWrapper";
import { useFieldArray, useForm } from "react-hook-form";

const fieldClass =
    "dark-field rounded-none border-zinc-800 bg-[#0e1016] text-zinc-100 shadow-none outline-none ring-0 placeholder:text-zinc-500 focus:border-[#8b7cff] disabled:cursor-not-allowed disabled:opacity-40 [color-scheme:dark]";

const textButtonClass =
    "rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

type JobExperienceEntry = {
    company: string;
    position: string;
    description: string;
    technologies: string;
    startDate: string;
    endDate: string;
    isCurrent: boolean;
};

type JobExperienceFormValues = {
    experiences: JobExperienceEntry[];
};

const emptyExperience = (): JobExperienceEntry => ({
    company: "",
    position: "",
    description: "",
    technologies: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
});

const JobExperience = () => {
    const {
        register,
        control,
        watch,
        setValue,
        formState: { errors },
    } = useForm<JobExperienceFormValues>({
        defaultValues: { experiences: [emptyExperience()] },
        mode: "onBlur",
    });
    const { fields, append, remove } = useFieldArray({
        control,
        name: "experiences",
    });
    const experiences = watch("experiences");

    return (
        <section className="min-w-0 max-w-3xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                    <h3 className="text-xl font-medium tracking-normal text-zinc-100">
                        Job experience
                    </h3>
                    <p className="mt-3 text-zinc-400">
                        Roles, dates, and the technologies used in each one.
                    </p>
                </div>
                <button
                    type="button"
                    className={`${textButtonClass} self-start text-[#8b7cff] md:self-auto`}
                    onClick={() => append(emptyExperience())}
                >
                    Add role
                </button>
            </div>

            <form
                className="mt-10"
                onSubmit={(event) => event.preventDefault()}
            >
                {fields.length === 0 ? (
                    <p className="text-zinc-400">No roles yet.</p>
                ) : (
                    <ul className="flex flex-col">
                        {fields.map((field, index) => {
                            const current = experiences?.[index]?.isCurrent ?? false;
                            const rowErrors = errors.experiences?.[index];
                            return (
                                <li
                                    key={field.id}
                                    className="flex flex-col gap-8 border-t border-zinc-800 py-10 first:border-t-0 first:pt-0"
                                >
                                    <div className="flex items-baseline justify-between gap-4">
                                        <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                                            Role {index + 1}
                                        </p>
                                        <button
                                            type="button"
                                            className={`${textButtonClass} text-red-400 hover:text-red-100`}
                                            onClick={() => remove(index)}
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    <div className="grid gap-8 sm:grid-cols-2">
                                        <InputWrapper label="Company">
                                            <FieldInput
                                                type="text"
                                                className={fieldClass}
                                                maxLength={120}
                                                {...register(`experiences.${index}.company`, {
                                                    required: "Company is required",
                                                })}
                                            />
                                            {rowErrors?.company?.message ? (
                                                <p className="text-sm text-red-400">
                                                    {rowErrors.company.message}
                                                </p>
                                            ) : null}
                                        </InputWrapper>
                                        <InputWrapper label="Position">
                                            <FieldInput
                                                type="text"
                                                className={fieldClass}
                                                maxLength={120}
                                                {...register(`experiences.${index}.position`, {
                                                    required: "Position is required",
                                                })}
                                            />
                                            {rowErrors?.position?.message ? (
                                                <p className="text-sm text-red-400">
                                                    {rowErrors.position.message}
                                                </p>
                                            ) : null}
                                        </InputWrapper>
                                    </div>

                                    <InputWrapper label="Description">
                                        <FieldTextarea
                                            className={fieldClass}
                                            rows={4}
                                            maxLength={600}
                                            {...register(`experiences.${index}.description`)}
                                        />
                                    </InputWrapper>

                                    <InputWrapper label="Technologies">
                                        <FieldInput
                                            type="text"
                                            className={fieldClass}
                                            maxLength={240}
                                            placeholder="TypeScript, React, Node.js"
                                            {...register(`experiences.${index}.technologies`)}
                                        />
                                    </InputWrapper>

                                    <div className="grid gap-8 sm:grid-cols-2">
                                        <InputWrapper label="Start date">
                                            <FieldInput
                                                type="date"
                                                className={fieldClass}
                                                {...register(`experiences.${index}.startDate`)}
                                            />
                                        </InputWrapper>
                                        <InputWrapper label="End date">
                                            <FieldInput
                                                type="date"
                                                className={fieldClass}
                                                disabled={current}
                                                {...register(`experiences.${index}.endDate`)}
                                            />
                                        </InputWrapper>
                                    </div>

                                    <label className="flex w-fit items-center gap-3 text-sm text-zinc-300">
                                        <input
                                            type="checkbox"
                                            className="size-4 accent-[#8b7cff]"
                                            {...register(`experiences.${index}.isCurrent`, {
                                                onChange: (event) => {
                                                    if (event.target.checked) {
                                                        setValue(`experiences.${index}.endDate`, "");
                                                    }
                                                },
                                            })}
                                        />
                                        Current role
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </form>
        </section>
    );
};

export default JobExperience;
