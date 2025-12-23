import logo from '../assets/logo.png'  

export default function Header({ onNavigate }) {
  return (
    <header className="header">
      <div className="header-left" onClick={() => onNavigate('home')}>
        <img src={logo} alt="Pizzeria React" className="header-logo" />
        <div className="header-title">Pizzeria Dev Web</div>
      </div>
      
      <nav className="header-nav">
        <button type="button" onClick={() => onNavigate('home')}>
          Accueil
        </button>
        <button type="button" onClick={() => onNavigate('contact')}>
          Contact
        </button>
      </nav>
    </header>
  )
}
