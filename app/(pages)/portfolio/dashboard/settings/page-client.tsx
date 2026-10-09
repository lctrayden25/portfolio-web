"use client";

import Account from "@/components/settings/Account";
import Tags from "@/components/settings/Tags";
import SiteHeader from "@/components/layout/SiteHeader";
import { useState, type ComponentType } from "react";

const settingsSections: {
    id: string;
    label: string;
    Panel: ComponentType;
}[] = [
        { id: "account", label: "Account", Panel: Account },
        { id: "tags", label: "Tags", Panel: Tags },
    ];

const textButtonClass =
    "rounded-none bg-transparent bg-none p-0 text-sm uppercase tracking-[0.18em] shadow-none hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40";

const SettingsPageClient = () => {
    const [section, setSection] = useState(settingsSections[0].id);
    const ActivePanel =
        settingsSections.find((item) => item.id === section)?.Panel ??
        settingsSections[0].Panel;

    return (
        <div className="min-h-screen bg-[#07080d] text-zinc-100">
            <SiteHeader
                brandHref="/portfolio"
                currentHref="/portfolio/dashboard/settings"
                links={[
                    { href: "/portfolio", label: "Portfolio" },
                    { href: "/portfolio/dashboard", label: "Dashboard" },
                    { href: "/portfolio/blogs", label: "Blogs" },
                    { href: "/portfolio/dashboard/storage", label: "Storage" },
                    { href: "/portfolio/dashboard/settings", label: "Settings" },
                ]}
            />

            <main className="px-5 py-16 md:py-24">
                <div className="mx-auto max-w-[1120px]">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#8b7cff]">
                        Dashboard
                    </p>
                    <div className="max-w-xl py-4">
                        <h2 className="text-zinc-100">Settings</h2>
                        <p className="mt-3 text-zinc-400">
                            Manage your account and site data.
                        </p>
                    </div>

                    <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
                        <nav
                            aria-label="Settings"
                            className="flex shrink-0 gap-6 border-b border-zinc-800 pb-4 md:w-44 md:flex-col md:gap-1 md:border-b-0 md:border-r md:pb-0 md:pr-8"
                        >
                            {settingsSections.map((item) => {
                                const current = section === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-current={current ? "true" : undefined}
                                        onClick={() => setSection(item.id)}
                                        className={`${textButtonClass} py-2 text-left ${current ? "text-[#8b7cff]" : "text-zinc-400 hover:text-zinc-100"}`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </nav>

                        <ActivePanel />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SettingsPageClient;
