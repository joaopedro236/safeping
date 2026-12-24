import {type Dispatch, type SetStateAction } from "react";
interface InterfaceCheckUser {
    setCheckUser: Dispatch<SetStateAction<boolean>>
    setErrorMessage: Dispatch<SetStateAction<string>>
}
export default async function checkUserRequisition({setCheckUser, setErrorMessage,}: InterfaceCheckUser) {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/checkUser`,{
            credentials:'include'
        })
        const data = await response.json()
        if (data?.Error) {
            setErrorMessage(data?.Error)
        }
        if(data?.Status) {
            setCheckUser(true)
        }
    } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : String(error))
    }
}