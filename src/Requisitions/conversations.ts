import type { Dispatch, SetStateAction } from 'react'
interface Profile {
    id: string
    name: string
    image_url: string | null
    last_message: string | null
}

interface interfacesConversations {
    setErrorMessage:Dispatch<SetStateAction<string>>;
    setUserFriendInfo: Dispatch<SetStateAction<Profile[]>>
}
export default async function conversationsRequisition({setErrorMessage, setUserFriendInfo}: interfacesConversations){
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/conversations`, {
            credentials:'include'
        })
        const data = await response.json()
        if (data?.Error) {
            setErrorMessage(data?.Error)
        }
        setUserFriendInfo(data)   
    } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : String(error))
    }
}