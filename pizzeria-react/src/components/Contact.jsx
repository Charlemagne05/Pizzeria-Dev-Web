export default function Contact() {
  return (
    <div className="contact-page">
      <h2 className="contact-page-title">Contactez-nous</h2>
      
      <div className="contact-layout">
        {/* Formulaire à gauche */}
        <section className="contact-section">
          <h3>Envoyez-nous un message</h3>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault()
              alert('Merci pour votre message !')
              e.target.reset()
            }}
          >
            <div className="form-group">
              <label htmlFor="name">Nom</label>
              <input id="name" name="name" type="text" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required />
            </div>

            <button type="submit" className="contact-button">
              Envoyer
            </button>
          </form>
        </section>

        {/* Carte à droite */}
        <section className="map-section">
          <h3>Où nous trouver ?</h3>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.257003847696!2d2.2954949769357778!3d48.87237699972133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fe97e76cd7f%3A0xe1866fb78636b6fb!2s123%20Av.%20des%20Champs-%C3%89lys%C3%A9es%2C%2075008%20Paris%2C%20France!5e0!3m2!1sfr!2sus!4v1766138954281!5m2!1sfr!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation Pizzeria React"
            ></iframe>
          </div>
          <div className="map-info">
            <p>📍 123 Avenue des Champs-Élysées</p>
            <p>75008 Paris, France</p>
            <p>🚇 Métro : Champs-Élysées - Clemenceau</p>
            <p>📞 01 23 45 67 89</p>
          </div>
        </section>
      </div>
    </div>
  )
}
