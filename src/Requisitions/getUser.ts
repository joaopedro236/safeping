import type { Dispatch, SetStateAction } from "react";
interface interfaceGetUser {
    setUserInfo: React.Dispatch<React.SetStateAction<{
        id: string
        name:  string
        image_url: string | null
    } | null>>
    setErrorMessage: Dispatch<SetStateAction<string>>
}
export default async function getUserRequisition({ setUserInfo, setErrorMessage }: interfaceGetUser) {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/getUser`, {
            credentials: 'include'
        })
        const data = await response.json()
        if (data?.Error) {
            setErrorMessage(data?.Error)
        }
        if (data?.Status) {
            setUserInfo(data)
        }
    } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : String(error))
    }
}