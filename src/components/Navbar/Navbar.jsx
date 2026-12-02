import {Nav, Link} from 'react-router-dom'
import {Wrench, Globe} from 'lucide-react'
import {useLanguage} from '../../Context/context.jsx'
import './Navbar.css'

const links = [
    {to: '/', labelKey: 'navHome'},
    {to: '/assistant', labelKey: 'navAssistant'},
    {to: '/library', labelKey: 'navLibrary'},
    {to: '/settings', labelKey: 'navSettings'},
]

function Navbar() {
    const {t, toggleLang} = useLanguage()

    return (
        <header className="navbar">
            <Link to="/" className="navbar__logo">
            <span className="navbar__logo-icon">
                <Wrench size={22} />
            </span>
                <span className="navbar__logo-text">FixIt</span>
            </Link>
            <nav className="navbar__links" aria-label="Main">
                {links.map((link) => (
                    <NavbarLink 
                    key={link.to}
                    to={link.to} 
                    end={link.to === '/'}
                    className={({ isActive }) =>
                        isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
                    }
                    >
                       {t(link.labelKey)}
                    </NavbarLink>
                ))}
            </nav>
            <button className="navbar__lang" onClick={toggleLang}
            aria-label={t('langLabel')} >
                <Globe size={20} />
            </button>
        </header>
    )
}
export default Navbar
