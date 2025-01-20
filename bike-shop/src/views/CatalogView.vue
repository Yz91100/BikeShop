<template>
  <div class="catalog-view">
    <h1>Our Products</h1>
    
    <div class="filters">
      <select v-model="categoryFilter">
        <option value="">All Categories</option>
        <option value="Mountain">Mountain</option>
        <option value="Road">Road</option>
        <option value="Hybrid">Hybrid</option>
        <option value="Electric">Electric</option>
        <option value="BMX">BMX</option>
      </select>

      <select v-model="priceSort">
        <option value="">Price Sort</option>
        <option value="asc">Low to High</option>
        <option value="desc">High to Low</option>
      </select>

      <label>
        <input type="checkbox" v-model="showAccessoriesOnly"> 
        Show Accessories Only
      </label>
    </div>

    <div class="products-grid">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.name" 
        :product="product"
        @add-to-cart="addToCart"
      />
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import ProductCard from '../components/ProductCard.vue'

export default {
  name: 'CatalogView',
  components: {
    ProductCard
  },
  data() {
    return {
      categoryFilter: '',
      priceSort: '',
      showAccessoriesOnly: false
    }
  },
  computed: {
    ...mapState(['bikes', 'accessories']),
    filteredProducts() {
      let products = this.showAccessoriesOnly ? [...this.accessories] : [...this.bikes, ...this.accessories]
      
      if (this.categoryFilter) {
        products = products.filter(p => p.category === this.categoryFilter)
      }

      if (this.priceSort) {
        products.sort((a, b) => {
          return this.priceSort === 'asc' ? a.price - b.price : b.price - a.price
        })
      }

      return products
    }
  },
  methods: {
    addToCart(product) {
      this.$store.commit('addToCart', product)
    }
  }
}
</script>

<style scoped>
.catalog-view {
  padding: 20px;
}
.filters {
  margin: 20px 0;
  display: flex;
  gap: 20px;
}
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
select, label {
  padding: 8px;
  border-radius: 4px;
}
</style>