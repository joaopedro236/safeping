import './navbar.css'
import TechText from '../../components/TechText.jsx'
import { type Dispatch, type SetStateAction } from 'react'

interface NavbarProps {
    section: string
    setSection: Dispatch<SetStateAction<string>>
}

export default function Navbar({ section, setSection }: NavbarProps) {
    const activeSection =
        section === 'searchProfile' || section === 'chat'
            ? 'searchProfile'
            : 'home'

    return (
        <nav
            className="Navbar w-full absolute top-0 left-0 h-[63px] z-[99] flex items-center justify-between px-3!"
            aria-label="Navegação principal"
        >
            <div className="navbar-brand flex items-center">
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

            <div className="nav-links">
                <button
                    type="button"
                    className={`nav-link ${activeSection === 'home' ? 'is-current' : ''}`}
                    aria-current={activeSection === 'home' ? 'page' : undefined}
                    onClick={() => setSection('home')}
                    title="Ir para conversas"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
                    </svg>
                    <span>Conversas</span>
                </button>

                <button
                    type="button"
                    className={`nav-link ${activeSection === 'searchProfile' ? 'is-current' : ''}`}
                    aria-current={activeSection === 'searchProfile' ? 'page' : undefined}
                    onClick={() => setSection('searchProfile')}
                    title="Buscar perfis"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="10.5" cy="10.5" r="6.5" />
                        <path d="m16 16 4.5 4.5" />
                    </svg>
                    <span>Buscar</span>
                </button>
            </div>
        </nav>
    )
}
