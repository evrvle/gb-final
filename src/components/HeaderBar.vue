<template>
  <header class="site-header">
    <div class="container header-inner">
      <div class="header-left">
        <img
          class="logo-mark"
          src="/assets/icons/logo.svg"
          alt="Logo"
          width="34"
          height="34"
        >
        <span class="brand">Interno</span>
      </div>
      <nav class="nav">
        <router-link to="/">
          Домой
        </router-link>
        <router-link to="/project">
          Проект
        </router-link>
        <router-link to="/blog">
          Блог
        </router-link>
      </nav>
    </div>
  </header>
</template>
<script>
export default { name: 'HeaderBar' }
</script>
