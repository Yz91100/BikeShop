<template>
  <header>
    <h1>Bike Shop</h1>
    <img src="@/assets/logo.png" alt="Bike Shop Logo" />
  </header>
</template>

<script>
export default {
  name: 'Header',
};
</script>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: #f8f9fa;
}

h1 {
  font-size: 2rem;
  color: #333;
}

img {
  height: 50px;
}
</style>