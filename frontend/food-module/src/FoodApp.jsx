import { Routes, Route, Navigate } from 'react-router-dom'
import RestaurantList from './pages/RestaurantList'
import MenuPage from './pages/MenuPage'

export default function FoodApp() {
  return (
    <Routes>
      <Route index element={<RestaurantList />} />
      <Route path="restaurant/:id" element={<MenuPage />} />
      <Route path="*" element={<Navigate to="/food" replace />} />
    </Routes>
  )
}
