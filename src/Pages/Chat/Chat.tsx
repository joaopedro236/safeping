import './chat.css'
import { cn } from "@/lib/utils"
import Message from '@/components/Message'
import type { Dispatch, SetStateAction } from 'react'
interface interfaceChat {
    section: string
    userInfo: {
        id: string
        name: string
        image_url: string
    }
    selectedUser: {
        id: string
        name: string
        image_url: string | null
    };
    setErrorMessage:Dispatch<SetStateAction<string>>
}
export default function Chat({ section, userInfo, selectedUser,setErrorMessage }: interfaceChat) {
    return (
        <>
            <section className={`Chat ${section == 'chat' ? 'block' : 'hidden'} w-full `}>
                <Message userInfo={userInfo} selectedUser={selectedUser} setErrorMessage={setErrorMessage}/>
            </section>
        </>
    )
}