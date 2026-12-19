import './chat.css'
import { cn } from "@/lib/utils"
import Message from '@/components/Message'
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
    }
}
export default function Chat({ section, userInfo, selectedUser }: interfaceChat) {
    return (
        <>
            <section className={`Chat ${section == 'chat' ? 'block' : 'hidden'} w-full`}>
                <Message userInfo={userInfo} selectedUser={selectedUser} />
            </section>
        </>
    )
}