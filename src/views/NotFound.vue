<template>
  <main class="section not-found">
    <div class="container not-found-inner">
      <h1 class="nf-title">404</h1>
      <p class="nf-text">Страница не найдена</p>
      <router-link class="nf-back" to="/">На главную</router-link>
    </div>
  </main>
  
</template>
<script>
export default { name: 'NotFound' }
</script>
<style scoped>
.not-found { padding: 120px 0; }
.not-found-inner { text-align: center; }
.nf-title { font-size: 96px; line-height: 1; margin: 0 0 16px; color: #292F36; }
.nf-text { font-size: 18px; margin: 0 0 24px; color: #4D5053; }
.nf-back { display: inline-block; padding: 12px 20px; border-radius: 8px; background: #CDA274; color: #fff; text-decoration: none; }
.nf-back:hover { opacity: 0.9; }
</style>

