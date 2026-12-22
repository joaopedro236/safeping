import { useState, useEffect, type Dispatch, type SetStateAction } from 'react'
import './searchProfile.css'
import searchProfileRequisition from '@/Requisitions/searchProfile'
interface Profile {
    id: string
    name: string
    image_url: string | null
}

interface Props {
    setErrorMessage: Dispatch<SetStateAction<string>>
    setSection: Dispatch<SetStateAction<string>>
    setSelectedUser: Dispatch<SetStateAction<Profile | null>>
    section: string
}
export default function SearchProfile({
    setErrorMessage,
    section,
    setSection,
    setSelectedUser
}: Props) {
    const [searchTerm, setSearchTerm] = useState('')
    const [searched, setSearched] = useState(false)
    const [profiles, setProfiles] = useState<Profile[]>([])
    useEffect(() => {
        if (!searchTerm.trim()) {
            setProfiles([])
            setSearched(false)
            return
        }

        setSearched(false)

        const delayDebounce = setTimeout(async () => {
            await searchProfileRequisition({
                message: searchTerm,
                quantity: 10,
                setErrorMessage,
                setProfiles
            })

            setSearched(true)
        }, 700)

        return () => clearTimeout(delayDebounce)
    }, [searchTerm])
    return (
        <>
            <section className={`${section == 'searchProfile' ? 'flex' : 'hidden'}  flex-col items-center justify-center w-full searchProfile p-3!  `}>
                <header className='flex flex-col items-center justify-center w-full '>
                    <input type="search" value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} name="search" id="search" placeholder='Procure um perfil' />
                </header>
                <div className='mt-4 w-full'>
                    {!searchTerm.trim() && (
                        <p className="text-gray-400 text-center mt-4">
                            Escreva algo para pesquisar perfis.
                        </p>
                    )}
                    {profiles.length > 0 ? (
                        profiles.map((profile, index) => (
                            <div key={index} className="flex items-center gap-2 p-2" onClick={() => {
    setSelectedUser(profile)
    setSection("chat")
}}>
                                <img
                                    src={profile.image_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}`}
                                    referrerPolicy="no-referrer"
                                    alt={profile.name}
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                                <h1>{profile.name}</h1>
                            </div>
                        ))
                    ) : searched ? (
                        <p className="text-center text-gray-500">
                            Nenhum perfil encontrado.
                        </p>
                    ) : null}
                </div>
            </section>
        </>
    )
}