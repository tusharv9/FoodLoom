import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { restaurants } from '../data/restaurants'
import { getCart, addToCart, updateCartQty } from '../lib/cartStorage'

export default function MenuPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = restaurants.find(r => r.id === parseInt(id))
  const [cart, setCart] = useState(getCart)

  useEffect(() => {
    const refresh = () => setCart(getCart())
    window.addEventListener('foodloom:cart-updated', refresh)
    return () => window.removeEventListener('foodloom:cart-updated', refresh)
  }, [])

  if (!restaurant) return (
    <div className="p-8 text-gray-500">Restaurant not found.</div>
  )

  const restaurantCart = cart.filter(
    (c) => c.restaurantId === restaurant.id
  )
  const total = restaurantCart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )
  const totalItems = restaurantCart.reduce((sum, item) => sum + item.qty, 0)

  const handleAdd = (item) => {
    addToCart(item, restaurant)
    setCart(getCart())
  }

  const handleRemove = (item) => {
    const key = `${restaurant.id}-${item.id}`
    updateCartQty(key, -1)
    setCart(getCart())
  }

  const getQty = (itemId) => {
    const key = `${restaurant.id}-${itemId}`
    return cart.find((c) => c.key === key)?.qty || 0
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <button
        onClick={() => navigate('/food')}
        className="text-orange-500 text-sm mb-4 hover:underline"
      >
        ← Back to restaurants
      </button>

      <div className="flex items-center gap-4 mb-6">
        <span className="text-5xl">{restaurant.image}</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{restaurant.name}</h1>
          <p className="text-gray-500 text-sm">
            {restaurant.cuisine} · ⭐ {restaurant.rating} · 🕐 {restaurant.deliveryTime}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-3">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Menu</h2>
          {restaurant.menu.map(item => {
            const qty = getQty(item.id)
            return (
              <div key={item.id}
                className="bg-white rounded-xl border border-gray-100 p-4 flex justify-between items-center shadow-sm">
                <div>
                  <h3 className="font-medium text-gray-800">{item.name}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                  <p className="text-orange-500 font-semibold mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {qty > 0 && (
                    <>
                      <button
                        onClick={() => handleRemove(item)}
                        className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold hover:bg-orange-200">
                        −
                      </button>
                      <span className="w-6 text-center font-semibold">
                        {qty}
                      </span>
                    </>
                  )}
                  <button
                    onClick={() => handleAdd(item)}
                    className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600">
                    +
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {restaurantCart.length > 0 && (
          <div className="lg:w-72">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                🛒 This restaurant ({totalItems})
              </h2>
              <div className="space-y-2 mb-4">
                {restaurantCart.map(item => (
                  <div key={item.key} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.name} × {item.qty}
                    </span>
                    <span className="font-medium text-gray-800">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-gray-800">
                <span>Subtotal</span>
                <span className="text-orange-500">${total.toFixed(2)}</span>
              </div>
              <Link
                to="/cart"
                className="block w-full mt-4 text-center bg-orange-500 text-white py-2.5 rounded-xl font-semibold hover:bg-orange-600 transition">
                View full cart →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
