import { createSlice } from '@reduxjs/toolkit'
import { getCart, cartItemCount } from '../lib/cartStorage'

const initialState = {
  items: getCart(),
  count: cartItemCount(getCart()),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    syncCart: (state) => {
      state.items = getCart()
      state.count = cartItemCount(state.items)
    },
  },
})

export const { syncCart } = cartSlice.actions
export default cartSlice.reducer
