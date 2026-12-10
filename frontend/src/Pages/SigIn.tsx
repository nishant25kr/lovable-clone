import { Link } from "react-router"

export const SignIn = () => {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f4f0] px-4 py-8 sm:px-6">
            <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-200/50 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-200/40 blur-3xl" />

            <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_32px_100px_-48px_rgba(37,25,70,0.35)] md:min-h-[590px] md:grid-cols-[1.05fr_0.95fr]">
                <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#211b35] p-10 text-white md:flex lg:p-14">
                    <div aria-hidden="true" className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
                    <div aria-hidden="true" className="absolute -right-10 -top-6 h-52 w-52 rounded-full border border-white/10" />
                    <div aria-hidden="true" className="absolute -bottom-36 -left-24 h-80 w-80 rounded-full bg-violet-500/30 blur-3xl" />

                    <Link to="/" className="relative flex w-fit items-center gap-3 text-lg font-semibold tracking-tight">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#6e48df]">
                            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                                <path d="M12 3.5 14.4 9.6 20.5 12l-6.1 2.4L12 20.5l-2.4-6.1L3.5 12l6.1-2.4L12 3.5Z" fill="currentColor" />
                            </svg>
                        </span>
                        lovable
                    </Link>

                    <div className="relative max-w-md">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">
                            Your next idea starts here
                        </p>
                        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight lg:text-5xl">
                            Pick up where your imagination left off.
                        </h1>
                        <p className="mt-5 max-w-sm text-base leading-7 text-white/65">
                            Sign in to keep creating, exploring, and bringing your ideas to life.
                        </p>
                    </div>

                    <p className="relative text-sm text-white/45">A little idea can go a long way.</p>
                </aside>

                <div className="flex items-center justify-center px-6 py-12 sm:px-12">
                    <div className="w-full max-w-sm">
                        <Link to="/" className="mb-12 inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-800 md:hidden">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                                    <path d="M12 3.5 14.4 9.6 20.5 12l-6.1 2.4L12 20.5l-2.4-6.1L3.5 12l6.1-2.4L12 3.5Z" fill="currentColor" />
                                </svg>
                            </span>
                            lovable
                        </Link>

                        <p className="text-sm font-medium text-violet-700">Welcome back</p>
                        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                            Sign in to Lovable
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Continue securely with your Google account.
                        </p>

                        <Link
                            to="/signup"
                            className="mt-9 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                        >
                            <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.05 46.98 31.95 46.98 24.55Z" />
                                <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" />
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
                            </svg>
                            Continue with Google
                        </Link>

                        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                            Google sign-in works for existing accounts and new accounts.
                        </p>

                        <div className="mt-10 border-t border-slate-100 pt-6 text-center">
                            <Link to="/" className="text-sm font-medium text-slate-500 transition hover:text-slate-900">
                                Back to home
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
