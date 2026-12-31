import './navbar.css'
import TechText from '../../components/TechText.jsx'
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

interface NavbarProps {
    section: string
    setSection: Dispatch<SetStateAction<string>>
}

const menuItems = [
    { label: 'Conversas', description: 'Suas mensagens', section: 'home', icon: 'chat' },
    { label: 'Buscar', description: 'Encontre pessoas', section: 'searchProfile', icon: 'search' },
    { label: 'Perfis', description: 'Explore perfis', section: 'searchProfile', icon: 'users' },
] as const

function MenuIcon({ name }: { name: string }) {
    if (name === 'chat') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 8.5 8.5 0 0 1-3.7-.85L4 20l1.35-4.1A8 8 0 1 1 20 11.5Z" /><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" /></svg>
    if (name === 'search') return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
    if (name === 'users') return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.7M18 14a5.5 5.5 0 0 1 3.5 5.2" /></svg>
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}

export default function Navbar({ section, setSection }: NavbarProps) {
    const [menuOpen, setMenuOpen] = useState(false)
    const activeSection = section === 'searchProfile' || section === 'chat' ? 'searchProfile' : 'home'

    useEffect(() => {
        if (!menuOpen) return
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false)
        }
        window.addEventListener('keydown', closeOnEscape)
        return () => window.removeEventListener('keydown', closeOnEscape)
    }, [menuOpen])

    const navigate = (target: string) => {
        setSection(target)
        setMenuOpen(false)
    }

    return (
        <>
            <nav className="Navbar w-full absolute top-0 left-0 h-[63px] z-[99] flex items-center justify-between px-3!" aria-label="Navegação principal">
                <div className="flex items-center gap-3">
                    <button type="button" className="navbar-menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Abrir menu" aria-expanded={menuOpen}>
                        <MenuIcon name="menu" />
                    </button>
                    <div className="navbar-brand flex items-center">
                        <TechText text="SafePing" fontWeight={600} fontSize={17} color="var(--text-primary)" accentColor="var(--text-primary)" align="left" style={{ width: '100%', height: '40px' }} />
                    </div>
                </div>
                <span className="navbar-caption">Conecte-se com segurança</span>
            </nav>

            <div className={`sidebar-backdrop ${menuOpen ? 'is-visible' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden={!menuOpen} />
            <aside className={`app-sidebar ${menuOpen ? 'is-open' : ''}`} aria-label="Menu de navegação" aria-hidden={!menuOpen}>
                <div className="sidebar-header">
                    <div>
                        <span className="sidebar-eyebrow">NAVEGAÇÃO</span>
                        <h2>Menu</h2>
                    </div>
                    <button type="button" className="sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Fechar menu">×</button>
                </div>

                <p className="sidebar-section-label">SEU ESPAÇO</p>
                <div className="sidebar-links">
                    {menuItems.map(item => (
                        <button key={item.label} type="button" className={`sidebar-link ${activeSection === item.section && (item.section === 'home' ? item.label === 'Conversas' : item.label === 'Buscar') ? 'is-active' : ''}`} onClick={() => navigate(item.section)}>
                            <span className="sidebar-link-icon"><MenuIcon name={item.icon} /></span>
                            <span className="sidebar-link-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
                            <span className="sidebar-link-line" />
                        </button>
                    ))}
                    <button type="button" className="sidebar-link sidebar-link-disabled" disabled title="Disponível em breve">
                        <span className="sidebar-link-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8 2 2-2 2 2 2-3 3-2-2-2 2" /></svg></span>
                        <span className="sidebar-link-copy"><strong>Bloqueados</strong><small>Gerencie seus bloqueios</small></span>
                        <span className="sidebar-coming-soon">Em breve</span>
                    </button>
                </div>
                <div className="sidebar-footer"><span className="sidebar-status-dot" /> SafePing <span>•</span> Conexões mais seguras</div>
            </aside>
        </>
    )
}
