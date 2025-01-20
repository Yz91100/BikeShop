<template>
  <div class="app-wrapper">
    <header class="header">
      <div class="container">
        <h1>Bike Shop</h1>
        <nav class="nav">
          <router-link class="nav-link" to="/">Home</router-link>
          <router-link class="nav-link" to="/catalog">Catalog</router-link>
          <router-link class="nav-link" to="/cart">Cart</router-link>
          <router-link class="nav-link" to="/contact">Contact</router-link>
        </nav>
      </div>
    </header>

    <main class="main">
      <div class="container">
        <router-view />
      </div>
    </main>

    <footer class="footer">
      <div class="container">
        <p>© 2025 Bike Shop. All rights reserved.</p>
        <nav>
          <router-link to="/">Home</router-link> |
          <router-link to="/catalog">Catalog</router-link> |
          <router-link to="/contact">Contact Us</router-link>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  padding: 2rem 0;
}

.footer {
  background-color: #f9fafb;
  padding: 1rem 0;
  text-align: center;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
  margin-top: auto; 
}
</style>
