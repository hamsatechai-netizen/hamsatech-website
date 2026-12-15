import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import '../styles/Navigation.css'

const links = [['Home', '/'], ['AI Labs', '/ai-labs'], ['Consulting', '/ai-governance'], ['Products', '/products'], ['Insights', '/insights'], ['About', '/about'], ['Contact', '/contact']]
function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  return <header className="navbar"><div className="nav-container">
    <Link to="/" className="nav-logo" aria-label="HamsaTech home"><span className="logo-icon"><img src="/logo.png" alt="HamsaTech AI with Empathy" width="64" height="64" /></span><span><span className="logo-text">HamsaTech</span><small>AI WITH EMPATHY</small></span></Link>
    <button className={`menu-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation menu" aria-expanded={isOpen} aria-controls="main-menu"><span></span><span></span><span></span></button>
    <nav id="main-menu" className={`nav-menu ${isOpen ? 'active' : ''}`} aria-label="Main navigation">{links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setIsOpen(false)} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}</nav>
  </div></header>
}
export default Navigation
