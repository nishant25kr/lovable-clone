import axios from "axios"
import { useCallback, useEffect, useRef, useState } from "react"
import { BACKEND_URL, GOOGLE_CLIENT_ID } from "../config"
import { useLocation, useNavigate } from "react-router"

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
    const [error, setError] = useState(
        GOOGLE_CLIENT_ID ? "" : "Google sign-in is not configured. Set VITE_GOOGLE_CLIENT_ID to enable it."
    )
    const [isLoading, setIsLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()
    const prompt = (location.state as { prompt?: string } | null)?.prompt
    const handleGoogleCredential = useCallback(async (credential: string) => {
        setError("")
        setIsLoading(true)

        try {
            const response = await axios.post(`${BACKEND_URL}/user/google`, { credential })
            console.log(response)
            localStorage.setItem("token", response.data.token)
            setSuccess(true)
            if(response.status == 200){
                navigate('/chat', { state: prompt ? { prompt } : null })
            }
        } catch (requestError) {
            if (axios.isAxiosError<{ message?: string }>(requestError)) {
                setError(requestError.response?.data?.message ?? "Google sign-in failed. Please try again.")
            } else {
                setError("Google sign-in failed. Please try again.")
            }
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        if (!GOOGLE_CLIENT_ID) {
            return
        }

        let disposed = false
        const initializeGoogleSignIn = () => {
            if (disposed) return

            if (!window.google) {
                setError("Google sign-in could not be loaded. Please try again later.")
                return
            }

            window.google.accounts.id.initialize({
                client_id: GOOGLE_CLIENT_ID,
                callback: ({ credential }) => {
                    void handleGoogleCredential(credential)
                }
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
            return () => {
                disposed = true
            }
        }

        let script = document.querySelector<HTMLScriptElement>(
            'script[src="https://accounts.google.com/gsi/client"]'
        )
        const shouldAppendScript = !script
        const onLoad = () => initializeGoogleSignIn()
        const onError = () => setError("Google sign-in could not be loaded. Please try again later.")

        if (!script) {
            script = document.createElement("script")
            script.src = "https://accounts.google.com/gsi/client"
            script.async = true
            script.defer = true
        }

        script.addEventListener("load", onLoad)
        script.addEventListener("error", onError)
        if (shouldAppendScript) {
            document.head.appendChild(script)
        }

        return () => {
            disposed = true
            script?.removeEventListener("load", onLoad)
            script?.removeEventListener("error", onError)
        }
    }, [handleGoogleCredential])

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <section className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
                <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
                <p className="mt-2 text-sm text-slate-600">Sign in to continue to your account.</p>

                <div ref={googleButton} className="mt-8 flex min-h-10 justify-center" />

                {isLoading && <p className="mt-4 text-sm text-slate-600" role="status">Signing in...</p>}
                {success && <p className="mt-4 text-sm text-green-700" role="status">Signed in successfully.</p>}
                {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
            </section>
        </main>
    )
}
