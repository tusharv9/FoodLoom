import { useParams, useNavigate } from 'react-router-dom'
import { recipes } from '../data/recipes'

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = recipes.find(r => r.id === parseInt(id))

  if (!recipe) return <div className="p-8 text-gray-500">Recipe not found.</div>

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/recipes')}
        className="text-green-500 text-sm mb-4 hover:underline"
      >
        ← Back to recipes
      </button>

      <div className="text-6xl mb-4">{recipe.image}</div>
      <h1 className="text-3xl font-bold text-gray-800">{recipe.name}</h1>
      <div className="flex gap-4 mt-2 mb-6">
        <span className="text-gray-400 text-sm">🕐 {recipe.time}</span>
        <span className="text-gray-400 text-sm">📂 {recipe.category}</span>
        <span className="text-gray-400 text-sm">📊 {recipe.difficulty}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-green-50 rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            🧂 Ingredients
          </h2>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"/>
                {ing}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            👨‍🍳 Instructions
          </h2>
          <ol className="space-y-3">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-700">
                <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
