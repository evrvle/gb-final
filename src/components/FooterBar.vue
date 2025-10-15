<template>
  <footer id="contact" class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        <div class="header-left">
          <img class="logo-mark" src="/assets/icons/logo.svg" alt="Logo" width="34" height="34">
          <span class="brand">Interno</span>
        </div>
        <div class="socials">
          <a href="#" class="social-link" aria-label="Twitter">
            <img src="/assets/icons/twitter-icon.svg" alt="Twitter" width="18" height="15">
          </a>
          <a href="#" class="social-link" aria-label="LinkedIn">
            <img src="/assets/icons/linkedin-icon.svg" alt="LinkedIn" width="16" height="16">
          </a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Страницы</h4>
        <ul>
          <li><router-link to="/">Домой</router-link></li>
          <li><router-link to="/blog">Блог</router-link></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Контакты</h4>
        <address>55 East Birchwood Ave. Brooklyn, New York 11201<br>contact@interno.com<br>(123) 456 - 7890</address>
      </div>
    </div>
    <div class="container footer-bottom"></div>
  </footer>
</template>
<script>
export default { name: 'FooterBar' }
</script>
