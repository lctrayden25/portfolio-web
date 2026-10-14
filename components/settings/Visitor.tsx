"use client";
import { generateVisitorTokenUrl, validateVisitorToken } from "@/lib/backend/mutation/visitorAction";
import { AiOutlineLink } from "react-icons/ai";

const actionClass =
    "inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#8b7cff]/40 disabled:hover:bg-transparent disabled:hover:text-[#8b7cff]";

const Visitor = () => {

    const onGenerateVisitorURL = async () => {
        if (!window.location.host) return;
        const origin = window.location.origin;
        await generateVisitorTokenUrl(origin);
    }

    // const onValidateVisitorToken = async () => {
    //     const result = await validateVisitorToken("6279aea0-ed9c-446a-a9eb-22e5e1ae89b7");
    //     console.log({ result })
    // }

    return (
        <section className="min-w-0 flex-1">
            <h3 className="text-xl font-medium tracking-normal text-zinc-100">
                Visitor
            </h3>
            <p className="mt-3 text-zinc-400">
                The visitor settings for projects page.
            </p>
            <div className="mt-8">
                <button type="button" className={actionClass} onClick={onGenerateVisitorURL}>
                    <AiOutlineLink size={14} aria-hidden />
                    Generate visitor URL
                </button>
            </div>
            {/* <div className="mt-8">
                <button type="button" className={actionClass} onClick={onValidateVisitorToken}>
                    <AiOutlineLink size={14} aria-hidden />
                    Validate visitor token
                </button>
            </div> */}
        </section>
    );
};

export default Visitor;
