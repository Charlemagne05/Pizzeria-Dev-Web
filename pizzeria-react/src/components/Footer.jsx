import logo from '../assets/logo.png'  

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-brand">
            <img src={logo} alt="Pizzeria React" className="footer-logo" />
            <h3>Pizzeria Dev Web</h3>
          </div>
          <p>Les meilleures pizzas artisanales depuis 2025</p>
        </div>
        
        <div className="footer-section">
          <h4>Navigation</h4>
          <button 
            className="footer-link" 
            onClick={() => onNavigate && onNavigate('home')}
          >
            Accueil
          </button>
          <button 
            className="footer-link" 
            onClick={() => onNavigate && onNavigate('contact')}
          >
            Contact
          </button>
        </div>
        
        <div className="footer-section">
          <h4>Horaires</h4>
          <p>Lun - Ven : 11h - 22h</p>
          <p>Sam - Dim : 12h - 23h</p>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📞 01 23 45 67 89</p>
          <p>📧 contact@pizzeria-react.fr</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Pizzeria React. Tous droits réservés.</p>
      </div>
    </footer>
  )
}
