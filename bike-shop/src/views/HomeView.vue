<template>
  <div class="home">
    <h1>Welcome to Our Bike Shop!</h1>
    <p>Explore our collection of bikes and accessories.</p>
    <router-link to="/catalog" class="btn">View Catalog</router-link>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
};
</script>

<style scoped>
.home {
  text-align: center;
  margin-top: 50px;
}

.btn {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 5px;
}
</style>