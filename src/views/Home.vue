<template>
  <div class="home-page">
    <!-- Banner (matches existing CSS selectors) -->
    <section id="home" class="banner">
      <div class="container banner-inner">
        <div class="banner-frame">
          <div class="banner-images">
            <img class="banner-photo" src="/assets/images/banner-photo.png" alt="Интерьер" width="1353" height="2028">
          </div>
          <div class="banner-intro">
            <h1>Пусть ваш дом <br>будет уникальным</h1>
            <p>Существует много вариаций Lorem Ipsum, которые можно использовать</p>
            <button class="btn btn-primary">
              Начать
              <img src="/assets/icons/button-arrow.svg" alt="" width="15" height="13">
            </button>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Project -->
    <section id="projects" class="section projects">
      <div class="container projects-inner">
        <div class="section-head centered">
          <h2>Следите за нашими проектами</h2>
          <p>Хорошо известно, что читатель будет отвлекаться на читабельный контент страницы</p>
        </div>
        <ProjectGrid :projects="homeProjects" />
      </div>
    </section>
    
    <!-- Counter (structure kept for spacing; bg handled by CSS) -->
    <section class="counter">
      <div class="container counter-inner">
        <div class="counter-item">
          <span class="counter-number">12</span>
          <span class="counter-text">Лет опыта</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">85</span>
          <span class="counter-text">Проектов</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">15</span>
          <span class="counter-text">Наград</span>
        </div>
        <div class="counter-item">
          <span class="counter-number">95</span>
          <span class="counter-text">Довольных клиентов</span>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
import ProjectGrid from '@/components/ProjectGrid.vue'

export default {
  name: 'HomePage',
  components: { ProjectGrid },
  data() {
    return {
      homeProjects: [
        { id: 1, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-01.png', category: 'Кухня' },
        { id: 2, title: 'Совеменная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-02.png', category: 'Кухня' },
        { id: 3, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-03.png', category: 'Офис' },
        { id: 4, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-04.png', category: 'Домой' }
      ]
    }
  }
}
</script>
