import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { API } from '../config/api'
import { normalizeStatus } from '../lib/orderStatus'

export default function OrdersPage() {
  const { user } = useSelector((state) => state.auth)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const email = encodeURIComponent(user?.email || '')
        const res = await axios.get(`${API.order}/api/order?email=${email}`)
        setOrders(res.data)
      } catch {
        setError('Could not load orders. Is OrderService running?')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user?.email])

  if (loading) {
    return <div className="p-8 text-gray-400">Loading your orders...</div>
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">📋 My orders</h1>
      <p className="text-gray-500 mb-6">Everything you have ordered on FoodLoom</p>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <div className="text-5xl mb-3">📭</div>
          <p className="text-gray-600 font-medium">No orders yet</p>
          <Link
            to="/food"
            className="inline-block mt-4 text-orange-500 font-medium hover:underline"
          >
            Order something delicious →
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:border-orange-200 transition"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="text-xs text-gray-400">Order #{order.id}</p>
                <h2 className="text-lg font-bold text-gray-800 mt-0.5">
                  {order.restaurantName}
                </h2>
                <p className="text-gray-500 text-sm mt-1">{order.items}</p>
                <p className="text-gray-400 text-xs mt-2">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block bg-orange-100 text-orange-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  {normalizeStatus(order.status)}
                </span>
                <p className="text-orange-500 font-bold mt-2">
                  ${Number(order.totalAmount).toFixed(2)}
                </p>
              </div>
            </div>
            <Link
              to={`/track?orderId=${order.id}`}
              className="inline-block mt-4 text-sm text-orange-500 font-medium hover:underline"
            >
              Track this order →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
