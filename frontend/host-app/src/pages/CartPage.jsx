import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { API } from '../config/api'
import {
  getCart,
  updateCartQty,
  removeFromCart,
  clearCart,
  cartTotal,
} from '../lib/cartStorage'

export default function CartPage() {
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const [items, setItems] = useState(getCart)
  const total = cartTotal(items)

  useEffect(() => {
    const refresh = () => setItems(getCart())
    window.addEventListener('foodloom:cart-updated', refresh)
    return () => window.removeEventListener('foodloom:cart-updated', refresh)
  }, [])

  const placeOrders = async () => {
    if (items.length === 0) return

    const byRestaurant = items.reduce((acc, item) => {
      const name = item.restaurantName
      if (!acc[name]) acc[name] = []
      acc[name].push(item)
      return acc
    }, {})

    try {
      let lastOrderId = null
      for (const [restaurantName, restaurantItems] of Object.entries(byRestaurant)) {
        const itemsLabel = restaurantItems
          .map((i) => `${i.name} x${i.qty}`)
          .join(', ')
        const amount = restaurantItems.reduce(
          (sum, i) => sum + i.price * i.qty,
          0
        )
        const res = await axios.post(`${API.order}/api/order`, {
          customerId: user?.email || 'guest',
          customerEmail: user?.email || 'guest@test.com',
          restaurantName,
          items: itemsLabel,
          totalAmount: amount,
        })
        lastOrderId = res.data.id
      }
      clearCart()
      window.dispatchEvent(new Event('foodloom:cart-updated'))
      navigate(`/track?orderId=${lastOrderId}`)
    } catch (err) {
      console.error(err)
      alert('Could not place order. Is OrderService running on port 5229?')
    }
  }

  if (items.length === 0) {
    return (
      <div className="p-8 max-w-lg mx-auto text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-gray-800">Your cart is empty</h1>
        <p className="text-gray-500 mt-2 mb-6">
          Add dishes from your favourite restaurants.
        </p>
        <Link
          to="/food"
          className="inline-block bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600"
        >
          Browse restaurants
        </Link>
      </div>
    )
  }

  const grouped = items.reduce((acc, item) => {
    if (!acc[item.restaurantName]) acc[item.restaurantName] = []
    acc[item.restaurantName].push(item)
    return acc
  }, {})

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">🛒 Your cart</h1>
      <p className="text-gray-500 mb-6">{items.length} line items</p>

      <div className="space-y-6">
        {Object.entries(grouped).map(([restaurantName, restaurantItems]) => (
          <div
            key={restaurantName}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <div className="bg-orange-50 px-5 py-3 flex items-center gap-2">
              <span className="text-2xl">{restaurantItems[0].restaurantImage}</span>
              <span className="font-semibold text-gray-800">{restaurantName}</span>
            </div>
            <div className="divide-y divide-gray-50">
              {restaurantItems.map((item) => (
                <div
                  key={item.key}
                  className="px-5 py-4 flex justify-between items-center gap-4"
                >
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-orange-500 text-sm font-semibold">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, -1)}
                      className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, 1)}
                      className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="text-gray-400 hover:text-red-500 text-sm ml-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky bottom-4">
        <div className="flex justify-between text-lg font-bold text-gray-800 mb-4">
          <span>Total</span>
          <span className="text-orange-500">${total.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={placeOrders}
          className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
        >
          Place order →
        </button>
      </div>
    </div>
  )
}
