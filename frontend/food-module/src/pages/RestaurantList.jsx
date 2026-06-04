import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { restaurants } from '../data/restaurants'

export default function RestaurantList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">
        🍽️ Restaurants near you
      </h1>
      <p className="text-gray-500 mb-2">Order food from the best places in town</p>
      <Link to="/cart" className="inline-block text-orange-500 text-sm font-medium mb-6 hover:underline">
        View cart →
      </Link>

      <input
        type="text"
        placeholder="Search restaurants or cuisines..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map(restaurant => (
          <div
            key={restaurant.id}
            onClick={() => navigate(`/food/restaurant/${restaurant.id}`)}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 cursor-pointer hover:shadow-md hover:border-orange-200 transition"
          >
            <div className="text-5xl mb-3">{restaurant.image}</div>
            <h2 className="text-lg font-bold text-gray-800">{restaurant.name}</h2>
            <p className="text-gray-500 text-sm">{restaurant.cuisine}</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="text-yellow-500 text-sm font-medium">
                ⭐ {restaurant.rating}
              </span>
              <span className="text-gray-400 text-sm">
                🕐 {restaurant.deliveryTime}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
