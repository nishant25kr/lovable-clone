import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router"

const examples = [
    "A portfolio for a product designer",
    "A launch page for a finance app",
    "A dashboard for a small team",
]

export const Home = () => {
    const [prompt, setPrompt] = useState("")
    const navigate = useNavigate()

    const startBuilding = (event: FormEvent) => {
        event.preventDefault()
        const nextPrompt = prompt.trim()

        if (!nextPrompt) return

        if (localStorage.getItem("token")) {
            navigate("/chat", { state: { prompt: nextPrompt } })
        } else {
            navigate("/signup", { state: { prompt: nextPrompt } })
        }
    }

    return (
        <main className="min-h-screen bg-[#f7f7f8] text-[#0d0d10]">
            <header className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between px-5 sm:px-8">
                <Link to="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-violet-600" aria-hidden="true">
                        <path d="M12 2.75 14.6 9.4l6.65 2.6-6.65 2.6L12 21.25l-2.6-6.65L2.75 12l6.65-2.6L12 2.75Z" fill="currentColor" />
                    </svg>
                    Lovable
                </Link>

                <nav className="flex items-center gap-2 sm:gap-5" aria-label="Primary navigation">
                    <Link to="/signin" className="hidden text-sm font-medium text-[#65656f] transition-colors hover:text-[#0d0d10] sm:block">
                        Sign in
                    </Link>
                    <Link
                        to="/signup"
                        className="gbtn inline-flex h-9 items-center rounded-[9px] px-3.5 text-sm font-medium text-white"
                    >
                        Start building
                    </Link>
                </nav>
            </header>

            <section className="mx-auto w-full max-w-[1120px] px-5 pt-12 sm:px-8 sm:pt-16 lg:pt-20">
                <div className="mx-auto max-w-[780px] text-center">
                    <p className="mb-5 text-[13px] font-medium text-violet-700">From idea to working page</p>
                    <h1 className="text-balance text-[44px] font-semibold leading-[1.05] tracking-[-0.045em] text-[#111114] sm:text-[58px] lg:text-[64px]">
                        Build a website by describing it.
                    </h1>
                    <p className="mx-auto mt-5 max-w-[560px] text-pretty text-[16px] leading-[1.5] text-[#65656f] sm:text-[17px]">
                        Type what you want. Watch a working React page take shape, ready to edit in your browser.
                    </p>
                </div>

                <form onSubmit={startBuilding} className="mx-auto mt-9 max-w-[760px]">
                    <label htmlFor="website-prompt" className="sr-only">Describe the website you want to build</label>
                    <div className="prompt-shell flex items-end gap-2 rounded-[14px] bg-white p-2">
                        <textarea
                            id="website-prompt"
                            value={prompt}
                            onChange={(event) => setPrompt(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter" && !event.shiftKey) {
                                    event.preventDefault()
                                    event.currentTarget.form?.requestSubmit()
                                }
                            }}
                            placeholder="Describe a page..."
                            rows={2}
                            className="min-h-[64px] min-w-0 flex-1 resize-none bg-transparent px-3 py-3 text-[15px] leading-6 text-[#18181b] outline-none placeholder:text-[#a1a1aa]"
                        />
                        <button
                            type="submit"
                            disabled={!prompt.trim()}
                            aria-label="Build website"
                            className="gbtn mb-1 mr-1 flex size-11 shrink-0 items-center justify-center rounded-[10px] text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>

                    <div className="mt-3 flex flex-wrap justify-center gap-2" aria-label="Prompt suggestions">
                        {examples.map((example) => (
                            <button
                                key={example}
                                type="button"
                                onClick={() => setPrompt(example)}
                                className="rounded-full px-3 py-1.5 text-[12.5px] font-medium text-[#65656f] transition-colors hover:bg-white hover:text-[#242428]"
                            >
                                {example}
                            </button>
                        ))}
                    </div>
                </form>

                <section className="preview-shell mx-auto mt-12 max-w-[1000px] overflow-hidden rounded-t-[16px] bg-white sm:mt-14" aria-label="Generated website preview">
                    <div className="flex h-11 items-center justify-between px-4">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="size-2.5 rounded-full bg-[#d4d4d8]" />
                            <span className="size-2.5 rounded-full bg-[#d4d4d8]" />
                            <span className="size-2.5 rounded-full bg-[#d4d4d8]" />
                        </div>
                        <div className="flex h-7 min-w-[240px] items-center justify-center rounded-[7px] bg-[#f4f4f5] px-3 text-[11.5px] text-[#71717a] sm:min-w-[320px]">
                            preview.local/solar
                        </div>
                        <div className="w-8" />
                    </div>

                    <div className="grid min-h-[330px] grid-cols-1 border-t border-[#ededf0] sm:min-h-[390px] sm:grid-cols-[210px_1fr]">
                        <aside className="hidden border-r border-[#ededf0] px-5 py-5 sm:block">
                            <div className="flex items-center gap-2 text-[13px] font-semibold">
                                <span className="size-5 rounded-[6px] bg-violet-600" />
                                Northstar
                            </div>
                            <div className="mt-8 space-y-1">
                                {["Overview", "Projects", "Team", "Settings"].map((item, index) => (
                                    <div
                                        key={item}
                                        className={index === 0
                                            ? "rounded-[8px] bg-[#f0efff] px-3 py-2 text-[12.5px] font-medium text-violet-700"
                                            : "px-3 py-2 text-[12.5px] text-[#71717a]"
                                        }
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </aside>

                        <div className="px-5 py-6 sm:px-8 sm:py-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-[12.5px] text-[#71717a]">Monday, June 12</p>
                                    <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.03em]">Good morning, Alex</h2>
                                </div>
                                <button type="button" className="gbtn hidden h-9 items-center rounded-[9px] px-3 text-[12.5px] font-medium text-white sm:flex">
                                    New project
                                </button>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {[
                                    ["Active projects", "12"],
                                    ["This week", "28h"],
                                    ["Completed", "84"],
                                ].map(([label, value]) => (
                                    <div key={label} className="rounded-[11px] bg-[#fafafa] px-4 py-4">
                                        <p className="text-[12px] text-[#71717a]">{label}</p>
                                        <p className="mt-2 text-[24px] font-semibold tabular-nums tracking-[-0.03em]">{value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 rounded-[11px] px-1 py-2">
                                <div className="flex items-center justify-between border-b border-[#ededf0] pb-3">
                                    <p className="text-[13px] font-semibold">Recent projects</p>
                                    <p className="text-[12px] text-[#71717a]">View all</p>
                                </div>
                                {[
                                    ["Mobile app", "Design", "72%"],
                                    ["Brand refresh", "Marketing", "48%"],
                                    ["Website launch", "Development", "91%"],
                                ].map(([name, category, progress]) => (
                                    <div key={name} className="grid grid-cols-[1fr_auto] items-center border-b border-[#ededf0] py-3 last:border-0">
                                        <div>
                                            <p className="text-[13px] font-medium">{name}</p>
                                            <p className="mt-0.5 text-[11.5px] text-[#71717a]">{category}</p>
                                        </div>
                                        <span className="text-[12.5px] font-medium tabular-nums text-[#65656f]">{progress}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </main>
    )
}
