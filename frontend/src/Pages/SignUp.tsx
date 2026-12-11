import axios from "axios"
import { useCallback, useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { BACKEND_URL, GOOGLE_CLIENT_ID } from "../config"

type GoogleCredentialResponse = {
    credential: string
}

type GoogleButtonOptions = {
    theme: "outline"
    size: "large"
    text: "continue_with"
    shape: "rectangular"
    width: string
}

declare global {
    interface Window {
        google?: {
            accounts: {
                id: {
                    initialize: (options: {
                        client_id: string
                        callback: (response: GoogleCredentialResponse) => void
                    }) => void
                    renderButton: (parent: HTMLElement, options: GoogleButtonOptions) => void
                }
            }
        }
    }
}

export const SignUp = () => {
    const googleButton = useRef<HTMLDivElement>(null)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(
        GOOGLE_CLIENT_ID ? "" : "Google sign-in is not configured."
    )
    const navigate = useNavigate()
    const location = useLocation()
    const prompt = (location.state as { prompt?: string } | null)?.prompt

    const finishSignUp = useCallback((token: string) => {
        localStorage.setItem("token", token)
        navigate("/chat", { state: prompt ? { prompt } : null })
    }, [navigate, prompt])

    const handleGoogleCredential = useCallback(async (credential: string) => {
        setError("")
        setIsLoading(true)
        try {
            const response = await axios.post(`${BACKEND_URL}/user/google`, { credential })
            finishSignUp(response.data.token)
        } catch (requestError) {
            if (axios.isAxiosError<{ message?: string }>(requestError)) {
                setError(requestError.response?.data?.message ?? "Sign-up failed. Please try again.")
            } else {
                setError("Sign-up failed. Please try again.")
            }
        } finally {
            setIsLoading(false)
        }
    }, [finishSignUp])

    useEffect(() => {
        if (!GOOGLE_CLIENT_ID || !googleButton.current) return

        let disposed = false
        const initializeGoogleSignIn = () => {
            if (disposed || !window.google) return
            window.google.accounts.id.initialize({
                client_id: GOOGLE_CLIENT_ID,
                callback: ({ credential }) => void handleGoogleCredential(credential)
            })
            if (googleButton.current) {
                window.google.accounts.id.renderButton(googleButton.current, {
                    theme: "outline",
                    size: "large",
                    text: "continue_with",
                    shape: "rectangular",
                    width: "320"
                })
            }
        }

        if (window.google) {
            initializeGoogleSignIn()
            return () => { disposed = true }
        }

        let script = document.querySelector<HTMLScriptElement>('script[src="https://accounts.google.com/gsi/client"]')
        const shouldAppend = !script
        if (!script) {
            script = document.createElement("script")
            script.src = "https://accounts.google.com/gsi/client"
            script.async = true
            script.defer = true
        }
        script.addEventListener("load", initializeGoogleSignIn)
        if (shouldAppend) document.head.appendChild(script)
        return () => {
            disposed = true
            script?.removeEventListener("load", initializeGoogleSignIn)
        }
    }, [handleGoogleCredential])

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        setError("")
        setIsLoading(true)
        try {
            await axios.post(`${BACKEND_URL}/user/signup`, { username, password })
            const response = await axios.post(`${BACKEND_URL}/user/signin`, { username, password })
            finishSignUp(response.data.token)
        } catch (requestError) {
            if (axios.isAxiosError<{ message?: string }>(requestError)) {
                setError(requestError.response?.data?.message ?? "Sign-up failed. Please try again.")
            } else {
                setError("Sign-up failed. Please try again.")
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f7f7f8] px-4 py-8">
            <section className="auth-card w-full max-w-[420px] rounded-[16px] bg-white p-6 sm:p-8">
                <Link to="/" className="flex w-fit items-center gap-2 text-[15px] font-semibold tracking-[-0.02em]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-violet-600" aria-hidden="true">
                        <path d="M12 2.75 14.6 9.4l6.65 2.6-6.65 2.6L12 21.25l-2.6-6.65L2.75 12l6.65-2.6L12 2.75Z" fill="currentColor" />
                    </svg>
                    Lovable
                </Link>

                <h1 className="mt-10 text-[32px] font-semibold leading-[1.05] tracking-[-0.04em]">Create an account</h1>
                <p className="mt-3 text-[14px] leading-6 text-[#71717a]">Save projects and continue building.</p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                    <label className="block text-[12.5px] font-medium text-[#3f3f46]" htmlFor="signup-username">
                        Username
                        <input id="signup-username" value={username} onChange={(event) => setUsername(event.target.value)} required
                            className="mt-2 h-11 w-full rounded-[10px] bg-white px-3 text-[14px] text-[#18181b] shadow-[0_0_0_1px_rgba(9,9,11,0.10)] outline-none focus:shadow-[0_0_0_2px_rgba(124,58,237,0.28)]" />
                    </label>
                    <label className="block text-[12.5px] font-medium text-[#3f3f46]" htmlFor="signup-password">
                        Password
                        <input id="signup-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required
                            className="mt-2 h-11 w-full rounded-[10px] bg-white px-3 text-[14px] text-[#18181b] shadow-[0_0_0_1px_rgba(9,9,11,0.10)] outline-none focus:shadow-[0_0_0_2px_rgba(124,58,237,0.28)]" />
                    </label>
                    {error && <p role="alert" className="text-[13px] text-red-600">{error}</p>}
                    <button type="submit" disabled={isLoading} className="gbtn h-11 w-full rounded-[10px] text-[14px] font-medium text-white disabled:opacity-50">
                        {isLoading ? "Creating account..." : "Create account"}
                    </button>
                </form>

                {GOOGLE_CLIENT_ID && (
                    <>
                        <div className="my-5 flex items-center gap-3 text-[12px] text-[#a1a1aa]">
                            <span className="h-px flex-1 bg-[#ededf0]" />or<span className="h-px flex-1 bg-[#ededf0]" />
                        </div>
                        <div ref={googleButton} className="flex min-h-11 justify-center" />
                    </>
                )}

                <p className="mt-7 text-center text-[13px] text-[#71717a]">
                    Already have an account?{" "}
                    <Link to="/signin" state={prompt ? { prompt } : null} className="font-medium text-[#18181b] hover:text-violet-700">
                        Sign in
                    </Link>
                </p>
            </section>
        </main>
    )
}
