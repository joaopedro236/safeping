
import './chat.css'
import {type Dispatch, type SetStateAction} from 'React'

import Message from '@/components/Message'
interface interfaceChat {
    section: string
    userInfo: {
        id: string
        name: string
        image_url: string | null
    }
    setSection:Dispatch<SetStateAction<string>>
    setErrorMessage:Dispatch<SetStateAction<string>>
    selectedUser: {
        id: string
        name: string
        image_url: string | null
    }
}

export default function Chat({
    section,
    userInfo,
    selectedUser,setSection,setErrorMessage
}: interfaceChat) {
    return (
        <>
            <section className={`Chat ${section == 'chat' ? 'block' : 'hidden'} w-full`}>
                <Message
                    userInfo={userInfo}
                    selectedUser={selectedUser}
                    setSection={setSection}
                    setErrorMessage={setErrorMessage}
                />
            </section>
        </>
    )
}
