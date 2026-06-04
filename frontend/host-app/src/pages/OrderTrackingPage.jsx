import { useState, useEffect, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams, Link } from 'react-router-dom'
import * as signalR from '@microsoft/signalr'
import axios from 'axios'
import { API } from '../config/api'
import { STATUS_STEPS, normalizeStatus, statusStepIndex } from '../lib/orderStatus'

function StatusStepper({ currentStatus }) {
  const currentIndex = statusStepIndex(currentStatus)

  return (
    <div className="flex items-center justify-between w-full mt-6 overflow-x-auto pb-2">
      {STATUS_STEPS.map((step, i) => (
        <div key={step} className="flex flex-col items-center flex-1 min-w-[4rem]">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
            ${i <= currentIndex ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-400'}`}
          >
            {i < currentIndex ? '✓' : i + 1}
          </div>
          <span
            className={`text-xs mt-1 text-center leading-tight
            ${i <= currentIndex ? 'text-orange-500 font-medium' : 'text-gray-400'}`}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function OrderTrackingPage() {
  const { user } = useSelector((state) => state.auth)
  const [searchParams, setSearchParams] = useSearchParams()
  const orderIdParam = searchParams.get('orderId') || ''

  const [orderId, setOrderId] = useState(orderIdParam)
  const [tracking, setTracking] = useState(null)
  const [updates, setUpdates] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadOrder = useCallback(async (id) => {
    if (!id) return
    setLoading(true)
    setError('')
    try {
      const res = await axios.get(`${API.order}/api/order/${id}`)
      const status = normalizeStatus(res.data.status)
      setTracking({ status, order: res.data })
      setUpdates([
        {
          status,
          time: new Date(res.data.createdAt).toLocaleTimeString(),
        },
      ])
    } catch {
      setError(`Order #${id} not found.`)
      setTracking(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const email = encodeURIComponent(user?.email || '')
        const res = await axios.get(`${API.order}/api/order?email=${email}`)
        setOrders(res.data)
      } catch {
        /* list optional */
      }
    }
    loadOrders()
  }, [user?.email])

  useEffect(() => {
    if (orderIdParam) {
      setOrderId(orderIdParam)
      loadOrder(orderIdParam)
    }
  }, [orderIdParam, loadOrder])

  useEffect(() => {
    if (!orderId) return

    const conn = new signalR.HubConnectionBuilder()
      .withUrl(`${API.delivery}/hubs/delivery`)
      .withAutomaticReconnect()
      .build()

    conn.on('OrderStatusUpdated', (data) => {
      const status = normalizeStatus(data.status)
      setTracking((prev) => ({ ...prev, status, order: prev?.order }))
      setUpdates((prev) => [
        ...prev,
        { status, time: new Date().toLocaleTimeString() },
      ])
    })

    conn
      .start()
      .then(() => conn.invoke('JoinOrderGroup', orderId))
      .catch(() =>
        setError('Could not connect to live tracking. Delivery service may be offline.')
      )

    const poll = setInterval(() => loadOrder(orderId), 15000)

    return () => {
      clearInterval(poll)
      conn.stop()
    }
  }, [orderId, loadOrder])

  const selectOrder = (id) => {
    setSearchParams({ orderId: String(id) })
    setOrderId(String(id))
    setUpdates([])
    loadOrder(String(id))
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800">🛵 Track your order</h1>
      <p className="text-gray-500 mt-1 mb-6">
        Live updates via SignalR ·{' '}
        <Link to="/orders" className="text-orange-500 hover:underline">
          View all orders
        </Link>
      </p>

      {orders.length > 0 && (
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Select an order to track
          </label>
          <select
            value={orderId}
            onChange={(e) => selectOrder(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="">Choose order...</option>
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                #{o.id} · {o.restaurantName} · {normalizeStatus(o.status)}
              </option>
            ))}
          </select>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {loading && !tracking && (
        <p className="text-gray-400">Loading order...</p>
      )}

      {!orderId && !loading && (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
          <p className="text-gray-600">
            Place an order from your cart or pick one above.
          </p>
          <Link
            to="/cart"
            className="inline-block mt-4 bg-orange-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-orange-600"
          >
            Go to cart
          </Link>
        </div>
      )}

      {orderId && tracking && (
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <span className="text-gray-500 text-sm">Order #{orderId}</span>
            <span className="bg-orange-100 text-orange-600 text-sm font-medium px-3 py-1 rounded-full">
              {tracking.status}
            </span>
          </div>

          {tracking.order && (
            <div className="mt-3 text-sm text-gray-600">
              <p className="font-medium text-gray-800">
                {tracking.order.restaurantName}
              </p>
              <p>{tracking.order.items}</p>
              <p className="text-orange-500 font-semibold mt-1">
                ${Number(tracking.order.totalAmount).toFixed(2)}
              </p>
            </div>
          )}

          <StatusStepper currentStatus={tracking.status} />

          <div className="mt-10">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">
              Live updates
            </h3>
            <div className="space-y-2">
              {updates.map((u, i) => (
                <div
                  key={`${u.status}-${i}`}
                  className="flex justify-between text-sm bg-gray-50 px-4 py-2 rounded-lg"
                >
                  <span className="text-gray-700">{u.status}</span>
                  <span className="text-gray-400">{u.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
