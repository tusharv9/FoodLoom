import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from './store/authSlice'
import { syncCart } from './store/cartSlice'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import OrderTrackingPage from './pages/OrderTrackingPage'
import CartPage from './pages/CartPage'
import OrdersPage from './pages/OrdersPage'
import HomePage from './pages/HomePage'

const FoodApp   = lazy(() => import('foodModule/FoodApp'))
const RecipeApp = lazy(() => import('recipeModule/RecipeApp'))
const AdminApp  = lazy(() => import('adminModule/AdminApp'))

function Navbar() {
  const { isLoggedIn, user } = useSelector((state) => state.auth)
  const cartCount = useSelector((state) => state.cart.count)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    const onCartUpdate = () => dispatch(syncCart())
    window.addEventListener('foodloom:cart-updated', onCartUpdate)
    dispatch(syncCart())
    return () => window.removeEventListener('foodloom:cart-updated', onCartUpdate)
  }, [dispatch])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <nav className="bg-orange-500 text-white px-8 py-4 flex items-center gap-6 shadow-md">
      <Link to="/" className="text-xl font-bold tracking-tight">
        🍜 FoodLoom
      </Link>
      <Link to="/food" className="hover:underline text-sm">Food</Link>
      <Link to="/recipes" className="hover:underline text-sm">Recipes</Link>
      {user?.role === 'Admin' && (
        <Link to="/admin" className="hover:underline text-sm">Admin</Link>
      )}
      <div className="ml-auto flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <span className="text-sm opacity-90 hidden sm:inline">
              Hi, {user?.fullName?.split(' ')[0]} 👋
            </span>
            <Link to="/cart" className="relative hover:underline text-sm">
              🛒 Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-white text-orange-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
            <Link to="/orders" className="hover:underline text-sm">My Orders</Link>
            <Link to="/track" className="hover:underline text-sm">Track</Link>
            <button
              onClick={handleLogout}
              className="bg-white text-orange-500 text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-orange-50 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm hover:underline">
              Log in
            </Link>
            <Link
              to="/register"
              className="bg-white text-orange-500 text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-orange-50 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ErrorBoundary>
        <Suspense fallback={
          <div className="p-8 text-gray-400 text-lg">Loading module...</div>
        }>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/food/*" element={
              <ProtectedRoute><FoodApp /></ProtectedRoute>
            } />
            <Route path="/recipes/*" element={
              <ProtectedRoute><RecipeApp /></ProtectedRoute>
            } />
            <Route path="/admin/*" element={
              <ProtectedRoute><AdminApp /></ProtectedRoute>
            } />
            <Route path="/cart" element={
              <ProtectedRoute><CartPage /></ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute><OrdersPage /></ProtectedRoute>
            } />
            <Route path="/track" element={
              <ProtectedRoute><OrderTrackingPage /></ProtectedRoute>
            } />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
