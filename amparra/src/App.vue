<script setup>
import '../src/style/style.css'
</script>

<template>
  <header>
      <nav>
        <p><RouterLink to="/"> home </RouterLink> / <RouterLink to="/test"> test </RouterLink> / <RouterLink to="/trash-maze"> trash-maze </RouterLink></p>
      </nav>
  </header>

<RouterView />
</template>

<style scoped>

</style>
