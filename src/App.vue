<style src="./assets/styles/main.css"></style>
<template>
  <div id="app">
    <HeaderBar/>
    <transition name="fade" mode="out-in">
      <router-view/>
    </transition>
    <FooterBar/>
  </div>
  
</template>
<script>
import HeaderBar from './components/HeaderBar.vue'
import FooterBar from './components/FooterBar.vue'
export default { name: 'App', components: { HeaderBar, FooterBar } }
</script>
<style>
.fade-enter-active, .fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
