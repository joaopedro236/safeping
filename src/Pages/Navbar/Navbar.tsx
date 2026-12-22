import './navbar.css'
import TechText from '../../components/TechText.jsx'
import { useState } from 'react'
import { type Dispatch, type SetStateAction } from 'react';

interface interfaceMenu {
    setSection: Dispatch<SetStateAction<string>>
}
export default function Navbar({ setSection }: interfaceMenu) {
    const [openMenu, setOpenMenu] = useState(false)
    return (
        <>
            <nav className="Navbar w-full absolute top-0 left-0 h-[63px]   z-[99] flex items-center justify-between px-3!">
                <div className="w-[200px] h-[40px] flex items-center    ">
                    <TechText
        text="SafePing"
        fontWeight={600}
        fontSize={17}

        color="#ffffff"
        accentColor="#ffffff"
        align="left"
        style={{ width: '100%', height: '40px' }}
    />

                </div>
                <svg xmlns="http://w3.org" width="24" role='button' className={`cursor-pointer openMenu     ${openMenu ? 'animation' : ''}`} onClick={() => setOpenMenu(prev => !prev)} height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="4" x2="20" y1="9" y2="9" />
                    <line x1="10" x2="20" y1="15" y2="15" />
                </svg>


            </nav>
            <aside
                className={`Menu fixed right-0 top-0 flex-col h-screen z-[90] items-center justify-center ${openMenu ? 'flex' : 'hidden!'
                    }`}
            >

                <button className="menu-item" onClick={() => {
                    setSection('home')
                    setOpenMenu(false)
                }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3 10 9-7 9 7" />
                        <path d="M5 9v12h14V9" />
                        <path d="M9 21v-7h6v7" />
                    </svg>
                    <span>Home</span>
                </button>

                <button className="menu-item"
                    onClick={() => {
                        setSection('searchProfile')
                        setOpenMenu(false)
                    }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="8" r="4" />
                        <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
                        <path d="M19 8v6" />
                        <path d="M16 11h6" />
                    </svg>
                    <span>Adicionar perfil</span>
                </button>

                <button className="menu-item" onClick={() => {
                    setSection('profile')
                    setOpenMenu(false)
                }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21a8 8 0 0 1 16 0" />
                    </svg>
                    <span>Perfil</span>
                </button>

                <button className="menu-item" onClick={() => {
                    setSection('community')
                    setOpenMenu(false)
                }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="8" r="3" />
                        <circle cx="17" cy="9" r="2.5" />
                        <path d="M3 20a6 6 0 0 1 12 0" />
                        <path d="M16 15a5 5 0 0 1 5 5" />
                    </svg>
                    <span>Comunidade</span>
                </button>

            </aside >
        </>
    )
}