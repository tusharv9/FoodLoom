import { Routes, Route, Navigate } from 'react-router-dom'
import RecipeList from './pages/RecipeList'
import RecipeDetail from './pages/RecipeDetail'

export default function RecipeApp() {
  return (
    <Routes>
      <Route index element={<RecipeList />} />
      <Route path="recipe/:id" element={<RecipeDetail />} />
      <Route path="*" element={<Navigate to="/recipes" replace />} />
    </Routes>
  )
}
