import ReactMarkdown from "react-markdown";

export default function MarkdownBody({ content }: { content: string }) {
	return (
		<div className="space-y-6 text-lg leading-8 text-zinc-300">
			<ReactMarkdown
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
						<pre className="overflow-x-auto border border-zinc-800 bg-[#0e1016] p-4 text-sm leading-6 text-zinc-100">
							{children}
						</pre>
					),
					code: ({ children }) => (
						<code className="font-mono text-[0.9em] text-[#c4b5fd]">{children}</code>
					),
				}}
			>
				{content}
			</ReactMarkdown>
		</div>
	);
}
