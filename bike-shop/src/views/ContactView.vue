<template>
  <div class="contact-view">
    <h1>Contact Us</h1>
    <ContactForm />
  </div>
</template>

<script>
import ContactForm from '../components/ContactForm.vue';

export default {
  name: 'ContactView',
  components: {
    ContactForm
  }
}
</script>

<style scoped>
.contact-view {
  padding: 20px;
}
</style>