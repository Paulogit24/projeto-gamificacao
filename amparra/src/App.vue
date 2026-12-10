<script setup>
import '../src/style/style.css'
</script>

<template>
  <header>
      <nav>
        <p><RouterLink to="/"> home </RouterLink> / <RouterLink to="/test"> test </RouterLink></p>
      </nav>
  </header>

<RouterView />
</template>

<style scoped>

</style>
