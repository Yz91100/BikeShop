<template>
  <div class="cart-view">
    <h1>Your Shopping Cart</h1>
    <div v-if="cartItems.length === 0" class="empty-cart">
      <p>Your cart is empty.</p>
    </div>
    <div v-else>
      <CartItem 
        v-for="item in cartItems" 
        :key="item.id" 
        :item="item" 
        @remove-item="removeFromCart" 
      />
      <div class="cart-total">
        <h3>Total: ${{ cartTotal.toFixed(2) }}</h3>
      </div>
    </div>
  </div>
</template>

<script>
import CartItem from '../components/CartItem.vue'
import { mapGetters } from 'vuex'

export default {
  name: 'CartView',
  components: {
    CartItem
  },
  computed: {
    ...mapGetters(['cartItems', 'cartTotal'])
  },
  methods: {
    removeFromCart(item) {
      this.$store.commit('removeFromCart', item.id)
    },
     addToCart(product) {
      this.$store.commit('addToCart', product)  // Change from dispatch to commit
    }
  }
}
</script>
<style scoped>
.cart-view {
  padding: 20px;
}
.cart-total {
  margin-top: 20px;
  padding: 10px;
  background-color: #f8f9fa;
}
.empty-cart {
  text-align: center;
  padding: 20px;
}
</style>