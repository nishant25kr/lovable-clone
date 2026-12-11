import { useEffect, useState } from "react"
import { BACKEND_URL } from "../config"
import axios from "axios"
import { useLocation, useNavigate } from "react-router"

export const Chat = () => {
    const location = useLocation()
    const initialPrompt = (location.state as { prompt?: string } | null)?.prompt ?? ""
    const [description, setDescription] = useState<string>(initialPrompt)
    const [url, setUrl] = useState<string>('')
    const navigate = useNavigate()
    
    useEffect(() => {
        const token = localStorage.getItem('token')
        if(!token){
            navigate('/signin')
        }
    },[])

    async function handleSubmit() {
        try {
            const res = await axios.post(`${BACKEND_URL}/chat/prompt`, {
                id: null,
                prompt: description,

            })
            setUrl(res.data.data.url)
            console.log(res)
        } catch (error: any) {
            console.log(error.message)
        }
    }

    return (
        <div className="border h-screen w-full flex ">

            <div className="border min-w-1/4">

                <div className="border min-h-7/8">

                </div>
                <div className="border p-2 flex justify-between gap-3">

                    <input
                        type="text"
                        className="border w-full"
                        placeholder="describe you app"
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button
                        className="border"

                        onClick={() => handleSubmit()}
                    >
                        Send
                    </button>

                </div>

            </div>

            <div className="border min-w-3/4">
                <iframe
                    src={url}
                    className="w-full h-full">
                </iframe>
            </div>

        </div>
    )

}