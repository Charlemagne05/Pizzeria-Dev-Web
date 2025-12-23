import { useState } from 'react'

import margheritaImg from '../assets/margherita.jpg'
import pepperoniImg from '../assets/pepperoni.jpg'
import quattroImg from '../assets/quattro.jpg'
import vegetarienneImg from '../assets/vegetarienne.jpg'
import bbqImg from '../assets/bbq.jpg'
import carnivoreImg from '../assets/carnivore.jpg'

const PIZZAS = [
  { id: 1, name: 'Margherita', image: margheritaImg, price: 10.99 },
  { id: 2, name: 'Pepperoni', image: pepperoniImg, price: 12.99 },
  { id: 3, name: 'Quattro Formaggi', image: quattroImg, price: 14.99 },
  { id: 4, name: 'Végétarienne', image: vegetarienneImg, price: 11.99 },
  { id: 5, name: 'BBQ Chicken', image: bbqImg, price: 13.99 },
  { id: 6, name: 'Carnivore', image: carnivoreImg, price: 15.99 },
]

export default function CartApp() {
  const [cart, setCart] = useState([])

  function addToCart(pizza) {
    const copy = [...cart]
    const found = copy.find((item) => item.id === pizza.id)

    if (found) {
      found.quantity = found.quantity + 1
    } else {
      copy.push({ ...pizza, quantity: 1 })
    }

    setCart(copy)
  }

  function increaseQuantity(id) {
    const copy = [...cart]
    const found = copy.find((item) => item.id === id)
    if (found) {
      found.quantity = found.quantity + 1
      setCart(copy)
    }
  }

  function decreaseQuantity(id) {
    const copy = [...cart]
    const found = copy.find((item) => item.id === id)
    if (!found) return

    if (found.quantity > 1) {
      found.quantity = found.quantity - 1
      setCart(copy)
    } else {
      setCart(copy.filter((item) => item.id !== id))
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="layout-inner">
      {/* Menu à gauche */}
      <div className="menu">
        <h2>Menu</h2>
        <div className="grid">
          {PIZZAS.map((pizza) => (
            <div key={pizza.id} className="pizza-card">
              <img className="pizza-image" src={pizza.image} alt={pizza.name} />
              <div className="pizza-name">{pizza.name}</div>
              <div className="pizza-price">{pizza.price.toFixed(2)}€</div>
              <button className="btn btn-add" onClick={() => addToCart(pizza)}>
                Ajouter
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Panier à droite */}
      <div className="sidebar">
        <h2>Panier</h2>
        {cart.length === 0 ? (
          <div className="cart-empty">Votre panier est vide</div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-name">
                    <img className="cart-image" src={item.image} alt={item.name} />
                    {item.name}
                  </div>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>
                    <div className="qty-display">{item.quantity}</div>
                    <button className="qty-btn" onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                    <button className="delete-btn" onClick={() => removeFromCart(item.id)}>
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div className="total-price">{total.toFixed(2)}€</div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
