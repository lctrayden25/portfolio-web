import { AiOutlineLink } from "react-icons/ai";

const actionClass =
    "inline-flex items-center gap-2 border border-[#8b7cff]/40 px-3 py-2 text-sm uppercase tracking-[0.18em] text-[#8b7cff] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 hover:text-[#c4b5fd] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#8b7cff]/40 disabled:hover:bg-transparent disabled:hover:text-[#8b7cff]";

const Visitor = () => {

    const generateVisitorURL = () => {
        console.log("generateVisitorURL");
    }

    return (
        <section className="min-w-0 flex-1">
            <h3 className="text-xl font-medium tracking-normal text-zinc-100">
                Visitor
            </h3>
            <p className="mt-3 text-zinc-400">
                The visitor settings for projects page.
            </p>
            <div className="mt-8">
                <button type="button" className={actionClass} onClick={generateVisitorURL}>
                    <AiOutlineLink size={14} aria-hidden />
                    Generate visitor URL
                </button>
            </div>
        </section>
    );
};

export default Visitor;
