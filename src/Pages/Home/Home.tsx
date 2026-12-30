import './home.css'
import Message from '@/components/Message'

import { useState, useEffect, type Dispatch, type SetStateAction } from 'react'
import conversationsRequisition from '@/Requisitions/conversations';
interface Profile {
    id: string
    name: string
    image_url: string | null
    last_message: string | null
}
interface interfaceHome {
    section: string;
    
        userInfo: {
    id: string
    name: string
    image_url: string | null
} | null
    setSection: Dispatch<SetStateAction<string>>
    setErrorMessage: Dispatch<SetStateAction<string>>
}
export default function Home({ section, userInfo, setSection, setErrorMessage }: interfaceHome) {
    const [userFriendInfo, setUserFriendInfo] = useState<Profile[]>([])
    useEffect(() => {
  if (section !== 'home') return;

  const fetchConversations = () => {
    conversationsRequisition({ 
      setErrorMessage, 
      setUserFriendInfo 
    });
  };

  fetchConversations();

  const intervalId = setInterval(fetchConversations, 30000);

  return () => clearInterval(intervalId);
}, [section]);

    const [search, setSearch] = useState('')
    const filteredUsers = Array.isArray(userFriendInfo)
        ? userFriendInfo.filter(user =>
            user.name?.toLowerCase().includes(search.toLowerCase().trim())
        )
        : []

    const [selectedUser, setSelectedUser] = useState<Profile | null>(null)
    return (
        <>
            <section className={`Home p-3!  ${section == 'home' ? 'flex' : 'hidden'} w-full flex-col`}>
                <header className='flex items-center justify-center w-full max-w-[1100px]'>
                    <input type="search" name="search" id="search" value={search}
                        onChange={(e) => setSearch(e.target.value)} className='search' placeholder='Procure um amigo pra conversar' />
                </header>
                <div className='flex flex-col gap-4'>

                    {filteredUsers.length > 0 ? (
                        filteredUsers.map((userFriendInfoMap, index) => (
                            <div key={index} onClick={() => {
                                setSelectedUser(userFriendInfoMap)
                                setSection('none')
                            }} className="flex items-center gap-4 w-full">
                                <img
                                    src={userFriendInfoMap?.image_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(userFriendInfoMap?.name)}`}
                                    referrerPolicy="no-referrer"
                                    alt={userFriendInfoMap?.name}
                                    className="w-9 h-9 rounded-full object-cover"
                                />
                                <div className='flex flex-col'>
                                    <h1>{userFriendInfoMap?.name}</h1>
                                    <p className="!p-0 !m-0 text-left leading-tight">
                                        {(() => {
                                            const message = (userFriendInfoMap?.last_message || '')
                                                .replace(/\s+/g, ' ')
                                                .trim()

                                            return message.length > 30
                                                ? message.slice(0, 30) + '...'
                                                : message
                                        })()}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>
                            {search.trim()
                                ? 'Nenhum amigo encontrado.'
                                : 'Você ainda não tem amigos para conversar.'}
                        </p>
                    )}
                </div>
            </section>
            {section === 'none' && selectedUser &&userInfo && (
                <div className="min-h-screen w-full flex flex-col">
                    <Message
                        setSection={setSection}
                        userInfo={userInfo}
                        selectedUser={selectedUser}
                        setErrorMessage={setErrorMessage}
                    />

                </div>
            )}
        </>
    )
}