const CART_KEY = 'foodloom_cart'

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
  window.dispatchEvent(new CustomEvent('foodloom:cart-updated', { detail: items }))
}

export function cartItemCount(items = getCart()) {
  return items.reduce((sum, i) => sum + i.qty, 0)
}

export function cartTotal(items = getCart()) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0)
}

export function addToCart(item, restaurant) {
  const cart = getCart()
  const key = `${restaurant.id}-${item.id}`
  const existing = cart.find((c) => c.key === key)
  if (existing) {
    saveCart(
      cart.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c))
    )
    return
  }
  saveCart([
    ...cart,
    {
      key,
      id: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantImage: restaurant.image,
    },
  ])
}

export function updateCartQty(key, delta) {
  const cart = getCart()
  const item = cart.find((c) => c.key === key)
  if (!item) return
  if (delta < 0 && item.qty <= 1) {
    saveCart(cart.filter((c) => c.key !== key))
    return
  }
  saveCart(
    cart.map((c) =>
      c.key === key ? { ...c, qty: Math.max(0, c.qty + delta) } : c
    ).filter((c) => c.qty > 0)
  )
}

export function removeFromCart(key) {
  saveCart(getCart().filter((c) => c.key !== key))
}

export function clearCart() {
  saveCart([])
}
