import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownBody({
	content,
	className = "min-w-0 space-y-6 text-lg leading-8 text-zinc-300",
}: {
	content: string;
	className?: string;
}) {
	return (
		<div className={className}>
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				components={{
					h1: ({ children }) => (
						<h2 className="pt-4 text-3xl text-zinc-100">{children}</h2>
					),
					h2: ({ children }) => (
						<h2 className="pt-4 text-2xl text-zinc-100">{children}</h2>
					),
					h3: ({ children }) => (
						<h3 className="pt-2 text-xl text-zinc-100">{children}</h3>
					),
					h4: ({ children }) => (
						<h4 className="pt-2 text-lg text-zinc-100">{children}</h4>
					),
					h5: ({ children }) => (
						<h5 className="pt-2 text-base text-zinc-100">{children}</h5>
					),
					h6: ({ children }) => (
						<h6 className="pt-2 text-sm text-zinc-100">{children}</h6>
					),
					p: ({ children }) => <p>{children}</p>,
					a: ({ href, children }) => (
						<a
							href={href}
							className="text-[#8b7cff] underline"
							target={href?.startsWith("http") ? "_blank" : undefined}
							rel={href?.startsWith("http") ? "noreferrer" : undefined}
						>
							{children}
						</a>
					),
					ul: ({ children }) => <ul className="list-disc space-y-2 pl-5">{children}</ul>,
					ol: ({ children }) => (
						<ol className="list-decimal space-y-2 pl-5">{children}</ol>
					),
					pre: ({ children }) => (
						<pre className="max-w-full min-w-0 overflow-x-auto border border-zinc-800 bg-[#0e1016] p-4 text-sm leading-6 text-zinc-100">
							{children}
						</pre>
					),
					code: ({ className, children }) => (
						<code
							className={`${className ? "" : "break-words"} font-mono text-[0.9em] text-[#c4b5fd]`}
						>
							{children}
						</code>
					),
					img: ({ src, alt }) => (
						<img src={src} alt={alt ?? ""} className="max-w-full" />
					),
					blockquote: ({ children }) => (
						<blockquote className="border-l-4 border-zinc-800 bg-[#0e1016] pl-4 text-zinc-100">
							{children}
						</blockquote>
					),
					table: ({ children }) => (
						<div className="max-w-full min-w-0 overflow-x-auto">
							<table className="w-full border-collapse text-left text-base leading-7 text-zinc-300">
								{children}
							</table>
						</div>
					),
					thead: ({ children }) => (
						<thead className="border-b border-zinc-700 text-zinc-100">
							{children}
						</thead>
					),
					tbody: ({ children }) => <tbody>{children}</tbody>,
					tr: ({ children }) => (
						<tr className="border-b border-zinc-800">{children}</tr>
					),
					th: ({ children }) => (
						<th className="px-3 py-2 font-medium">{children}</th>
					),
					td: ({ children }) => <td className="px-3 py-2">{children}</td>,
				}}
			>
				{content}
			</ReactMarkdown>
		</div>
	);
}
