import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const features = [
  {
    icon: '🍕',
    title: 'Top restaurants',
    text: 'Pizza, burgers, sushi, curry — all in one place.',
  },
  {
    icon: '⚡',
    title: 'Fast delivery',
    text: 'Track your rider in real time from kitchen to door.',
  },
  {
    icon: '🥗',
    title: 'Home cooking',
    text: 'Step-by-step recipes when you want to cook yourself.',
  },
]

const popular = [
  { emoji: '🍕', label: 'Italian', to: '/food' },
  { emoji: '🍔', label: 'American', to: '/food' },
  { emoji: '🍣', label: 'Japanese', to: '/food' },
  { emoji: '🍛', label: 'Indian', to: '/food' },
]

export default function HomePage() {
  const { isLoggedIn, user } = useSelector((state) => state.auth)

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_50%,white,transparent_40%)]" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
          <p className="text-orange-100 text-sm font-medium tracking-wide uppercase mb-3">
            Delivered hot & fresh
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-2xl">
            {isLoggedIn
              ? `${user?.fullName?.split(' ')[0]}, craving something delicious?`
              : 'Your city\'s flavours, one tap away'}
          </h1>
          <p className="mt-4 text-lg text-orange-50 max-w-xl">
            Order from local favourites, follow every step of delivery, and
            explore chef-curated recipes — all on FoodLoom.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={isLoggedIn ? '/food' : '/register'}
              className="bg-white text-orange-600 px-8 py-3.5 rounded-xl font-bold shadow-lg hover:bg-orange-50 transition"
            >
              {isLoggedIn ? 'Order now' : 'Get started free'}
            </Link>
            <Link
              to={isLoggedIn ? '/recipes' : '/login'}
              className="border-2 border-white/80 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              Browse recipes
            </Link>
          </div>
          <div className="mt-10 flex gap-8 text-sm text-orange-100">
            <span><strong className="text-white">50+</strong> restaurants</span>
            <span><strong className="text-white">25 min</strong> avg delivery</span>
            <span><strong className="text-white">4.8★</strong> rated app</span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular cuisines</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {popular.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm hover:shadow-md hover:border-orange-200 transition"
            >
              <div className="text-4xl mb-2">{item.emoji}</div>
              <span className="font-medium text-gray-800">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Why FoodLoom?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-bold text-gray-800">{f.title}</h3>
                <p className="text-gray-500 mt-2 text-sm">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 md:p-10 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold">Cook tonight?</h2>
            <p className="mt-2 text-green-50">
              Pasta, tikka masala, tacos — easy recipes with ingredients & steps.
            </p>
          </div>
          <Link
            to="/recipes"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition text-center shrink-0"
          >
            Explore recipes
          </Link>
        </div>
      </section>

      {isLoggedIn && (
        <section className="max-w-6xl mx-auto px-6 pb-12">
          <div className="grid sm:grid-cols-3 gap-4">
            <Link
              to="/cart"
              className="rounded-2xl border-2 border-dashed border-orange-200 p-5 hover:bg-orange-50 transition text-center"
            >
              <span className="text-3xl">🛒</span>
              <p className="font-semibold text-gray-800 mt-2">Your cart</p>
            </Link>
            <Link
              to="/orders"
              className="rounded-2xl border-2 border-dashed border-orange-200 p-5 hover:bg-orange-50 transition text-center"
            >
              <span className="text-3xl">📋</span>
              <p className="font-semibold text-gray-800 mt-2">My orders</p>
            </Link>
            <Link
              to="/track"
              className="rounded-2xl border-2 border-dashed border-orange-200 p-5 hover:bg-orange-50 transition text-center"
            >
              <span className="text-3xl">🛵</span>
              <p className="font-semibold text-gray-800 mt-2">Track delivery</p>
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}
