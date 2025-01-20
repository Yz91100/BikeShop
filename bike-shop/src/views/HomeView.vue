<template>
  <section class="hero">
    <div class="container hero-content">
      <h2 class="hero-title">Welcome to our Bike Shop!</h2>
      <p class="hero-subtitle">Explore our collection of bikes and accessories.</p>
      <router-link class="button" to="/catalog">View Catalog</router-link>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HomeView',
};
</script>

<style scoped>
.hero {
  background-color: #f3f4f6;
  padding: 4rem 0;
  text-align: center;
}

.hero-title {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
}

.hero-subtitle {
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.hero-content {
  max-width: 600px;
  margin: 0 auto;
}
</style>
