import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { recipes } from '../data/recipes'

const difficultyColor = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Hard: 'bg-red-100 text-red-700',
}

export default function RecipeList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filtered = recipes.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">🥗 Recipes</h1>
      <p className="text-gray-500 mb-6">Discover and cook amazing dishes</p>

      <input
        type="text"
        placeholder="Search recipes or categories..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map(recipe => (
          <div
            key={recipe.id}
            onClick={() => navigate(`/recipes/recipe/${recipe.id}`)}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 cursor-pointer hover:shadow-md hover:border-green-200 transition"
          >
            <div className="text-5xl mb-3">{recipe.image}</div>
            <h2 className="text-lg font-bold text-gray-800">{recipe.name}</h2>
            <p className="text-gray-500 text-sm">{recipe.category}</p>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-gray-400 text-sm">🕐 {recipe.time}</span>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColor[recipe.difficulty]}`}>
                {recipe.difficulty}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
