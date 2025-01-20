<template>
  <footer>
    <div class="footer-content">
      <p>&copy; {{ currentYear }} Bike Shop. All rights reserved.</p>
      <nav>
        <ul>
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/catalog">Catalog</router-link></li>
          <li><router-link to="/contact">Contact Us</router-link></li>
        </ul>
      </nav>
    </div>
  </footer>
</template>

<script>
export default {
  data() {
    return {
      currentYear: new Date().getFullYear()
    };
  }
}
</script>

<style scoped>
.footer-content {
  text-align: center;
  padding: 1rem;
  background-color: #f8f9fa;
}
footer nav ul {
  list-style-type: none;
  padding: 0;
}
footer nav ul li {
  display: inline;
  margin: 0 10px;
}
</style>