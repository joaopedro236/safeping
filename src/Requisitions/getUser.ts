import type { Dispatch, SetStateAction } from "react";
interface interfaceGetUser {
    setUserInfo: Dispatch<SetStateAction<string>>
    setErrorMessage: Dispatch<SetStateAction<string>>
}
export default async function getUserRequisition({setUserInfo, setErrorMessage}: interfaceGetUser) {
    try {
        const response =await fetch(`${import.meta.env.VITE_API_URL}/getUser`, {
            credentials:'include'
        })
        const data = await response.json()
        if (data?.Error) {
            setErrorMessage(data?.Error)
        }
        if (data?.Status) {
            setUserInfo(data)
        }
    } catch (error) {
        setErrorMessage(error)
    }
}