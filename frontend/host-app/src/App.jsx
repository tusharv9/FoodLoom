import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

// Lazily load remote microfrontends
const FoodApp   = lazy(() => import('foodModule/FoodApp'))
const RecipeApp = lazy(() => import('recipeModule/RecipeApp'))
const AdminApp  = lazy(() => import('adminModule/AdminApp'))

function Navbar() {
  return (
    <nav className="bg-orange-500 text-white px-8 py-4 flex gap-8 items-center shadow-md">
      <span className="text-xl font-bold tracking-tight">🍜 FoodLoom</span>
      <Link to="/"       className="hover:underline">Home</Link>
      <Link to="/food"   className="hover:underline">Food</Link>
      <Link to="/recipes" className="hover:underline">Recipes</Link>
      <Link to="/admin"  className="hover:underline">Admin</Link>
    </nav>
  )
}

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-gray-800">Welcome to FoodLoom 🍜</h1>
      <p className="mt-3 text-gray-500 text-lg">
        Smart food delivery, recipes and real-time tracking.
      </p>
      <div className="mt-6 flex gap-4">
        <Link to="/food"
          className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600">
          Order Food
        </Link>
        <Link to="/recipes"
          className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600">
          Browse Recipes
        </Link>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={
        <div className="p-8 text-gray-400 text-lg">Loading module...</div>
      }>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/food/*"  element={<FoodApp />} />
          <Route path="/recipes/*" element={<RecipeApp />} />
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}