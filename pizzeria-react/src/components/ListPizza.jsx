import margheritaImg from '../assets/margherita.png'
import pepperoniImg from '../assets/pepperoni.png'
import quattroImg from '../assets/quattro.png'
import vegetarienneImg from '../assets/vegetarienne.png'
import bbqImg from '../assets/bbq.png'
import carnivoreImg from '../assets/carnivore.png'

const PIZZAS = [
  { id: 1, name: 'Margherita', image: margheritaImg, price: 10.99 },
  { id: 2, name: 'Pepperoni', image: pepperoniImg, price: 12.99 },
  { id: 3, name: 'Quattro Formaggi', image: quattroImg, price: 14.99 },
  { id: 4, name: 'Végétarienne', image: vegetarienneImg, price: 11.99 },
  { id: 5, name: 'BBQ Chicken', image: bbqImg, price: 13.99 },
  { id: 6, name: 'Carnivore', image: carnivoreImg, price: 15.99 },
]

export default function ListPizza() {
  return (
    <div className="menu">
      <h2>Menu (liste simple)</h2>
      <div className="grid">
        {PIZZAS.map((pizza) => (
          <div key={pizza.id} className="pizza-card">
            <img className="pizza-image" src={pizza.image} alt={pizza.name} />
            <div className="pizza-name">{pizza.name}</div>
            <div className="pizza-price">{pizza.price.toFixed(2)}€</div>
          </div>
        ))}
      </div>
    </div>
  )
}
