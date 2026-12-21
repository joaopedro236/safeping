import './navbar.css'
import { Download04Icon, Rocket01Icon, Settings02Icon } from '@hugeicons/core-free-icons';
import BranchedMenu from '../../components/BranchedMenu.jsx';
import TechText from '../../components/TechText.jsx'
import { useState } from 'react'

export default function Navbar() {
    const [openMenu, setOpenMenu] = useState(false)
    return (
        <>
            <nav className="Navbar w-full fixed top-0 left-0 h-[63px]   z-[99] flex items-center justify-between px-3!">
                <div className='w-fit'>
                    <TechText
                        text="SafePing"
                        fontWeight={600}
                        fontSize={17}
                        reveal="letter"
                        dashLength={4}
                        dashGap={2}
                        specks={15}
                        intro="none"
                        introDuration={2}
                        clickKick
                        guides={false}
                        fontFamily=""
                        letterSpacing={-0.05}
                        accentColor="currentColor"
                        reach={200}
                        softness={0.7}
                        lineStyle="dashed"
                        strokeWidth={1.5}
                        speed={1}
                        bounce={0.4}
                        selection
                        labels
                        color="currentColor"
                        align="left"
                        draggable
                        sweep
                    />

                </div>
                <svg xmlns="http://w3.org" width="24" role='button' className={`cursor-pointer openMenu     ${openMenu ? 'animation' : ''}`} onClick={() => setOpenMenu(prev => !prev)} height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="4" x2="20" y1="9" y2="9" />
                    <line x1="10" x2="20" y1="15" y2="15" />
                </svg>


            </nav>
            <aside className={`Menu fixed right-0 top-0 flex-col h-screen z-[98] ${openMenu ? 'flex ' : 'hidden'} items-center justify-center`}>

                
                    <a href="/" className="menu-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m3 10 9-7 9 7" />
                            <path d="M5 9v12h14V9" />
                            <path d="M9 21v-7h6v7" />
                        </svg>
                        <span>Home</span>
                    </a>

                    <a href="/adicionar-perfil" className="menu-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="8" r="4" />
                            <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
                            <path d="M19 8v6" />
                            <path d="M16 11h6" />
                        </svg>
                        <span>Adicionar perfil</span>
                    </a>

                    <a href="/perfil" className="menu-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21a8 8 0 0 1 16 0" />
                        </svg>
                        <span>Perfil</span>
                    </a>

                    <a href="/comunidade" className="menu-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="8" r="3" />
                            <circle cx="17" cy="9" r="2.5" />
                            <path d="M3 20a6 6 0 0 1 12 0" />
                            <path d="M16 15a5 5 0 0 1 5 5" />
                        </svg>
                        <span>Comunidade</span>
                    </a>

                </aside>
            </>
    )
}