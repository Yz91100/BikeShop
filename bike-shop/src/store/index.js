import { createStore } from 'vuex'
import bikes from '../data/bikes'
import accessories from '../data/accessories'

export default createStore({
  state: {
    cart: [],
    bikes,
    accessories
  },
  mutations: {
    addToCart(state, item) {
      state.cart.push({
        ...item,
        id: Date.now(),
        quantity: 1
      })
    },
    removeFromCart(state, itemId) {
      state.cart = state.cart.filter(item => item.id !== itemId)
    }
  },
  getters: {
    cartItems: state => state.cart,
    cartTotal: state => state.cart.reduce((total, item) => total + item.price, 0)
  }
})