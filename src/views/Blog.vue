<template>
  <div class="page-blog">
    <!-- Banner -->
    <section class="banner blog-banner">
      <div class="banner-images">
        <img class="banner-photo" src="/assets/images/blog-banner.png" alt="Интерьер" width="2070" height="1380">
      </div>
      <div class="banner-intro">
        <div class="banner-title">
          <h1>Статьи & Новости</h1>
          <p>Домой / Блог</p>
        </div>
      </div>
    </section>

    <!-- Latest Post -->
    <section class="section latest-post">
      <div class="container">
        <div class="latest-post-card">
          <div class="latest-post-image">
            <img src="/assets/images/blog-latest.png" alt="Low Cost Latest Invented Interior Designing Ideas" width="569" height="478">
          </div>
          <div class="latest-post-content">
            <div class="latest-post-text">
              <h2>Low Cost Latest Invented Interior Designing Ideas</h2>
              <p>С того времени этот, похожий на латинский, текст стал стандартом в печатной промышленности для примеров шрифтов и текстов. Перед появлением электронных издательств дизайнеры импровизировали в работе над макетами, изображая текст при помощи волнистых линий. С появлением самоклеющихся наклеек с напечатанным текстом «Lorem ipsum» появился более реалистичный способ обозначения расположения текста на странице.</p>
            </div>
            <div class="latest-post-meta">
              <span class="post-date">26 December,2022</span>
            <router-link to="/blog/1" class="post-arrow" aria-label="Читать статью: Low Cost Latest Invented Interior Designing Ideas">
              <img src="/assets/icons/button-blog.svg" alt="" width="52" height="52">
            </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Posts -->
    <section class="section blog-posts">
      <div class="container">
        <div class="section-head centered">
          <h2>Статьи & Новости</h2>
        </div>

        <div class="posts">
          <article v-for="post in paginatedPosts" :key="post.id" class="post" :class="{ 'post-highlighted': post.highlighted }">
            <div class="post-image">
              <img :src="post.image" :alt="post.title" width="340" height="289">
            </div>
            <div class="post-content">
              <h3 class="post-title">{{ post.title }}</h3>
              <div class="post-date">{{ post.date }}</div>
            </div>
            <router-link :to="`/blog/${post.id}`" class="post-arrow" :aria-label="'Читать статью: ' + post.title">
              <img src="/assets/icons/button-blog.svg" alt="" width="70" height="70">
            </router-link>
          </article>
        </div>

        <div class="pagination">
          <button v-for="page in totalPages" :key="page" class="pagination-btn" :class="{ active: page === currentPage }" @click="goToPage(page)">
            {{ page.toString().padStart(2, '0') }}
          </button>
          <button class="pagination-btn pagination-next" @click="nextPage">
            <img src="/assets/icons/button-blog.svg" alt="Следующая страница" width="52" height="52">
          </button>
        </div>
      </div>
    </section>
  </div>
  
</template>

<script>
export default {
  name: 'BlogPage',
  data() {
    return {
      currentPage: 1,
      postsPerPage: 3,
      blogPosts: [
        { id: 1, title: 'Создадим лучший макет перепланировки', date: '26 Декабрь,2022', image: '/assets/images/blog-post-01.png', tag: 'Дизайн кухни', highlighted: false },
        { id: 2, title: 'Лучшие интерьерные идеи по низкой цене', date: '22 Декабрь,2022', image: '/assets/images/blog-post-02.png', tag: 'Дизайн для жизни', highlighted: true },
        { id: 3, title: 'Лучшие интерьерные решения для офисов', date: '25 Декабрь,2022', image: '/assets/images/blog-post-03.png', tag: 'Дизайн Интерьера', highlighted: false },
        { id: 4, title: 'Создадим лучший макет перепланировки', date: '26 Декабрь,2022', image: '/assets/images/blog-post-04.png', tag: 'Дизайн кухни', highlighted: false },
        { id: 5, title: 'Лучшие интерьерные идеи по низкой цене', date: '22 Декабрь,2022', image: '/assets/images/blog-post-05.png', tag: 'Дизайн для жизни', highlighted: false },
        { id: 6, title: 'Лучшие интерьерные решения для офисов', date: '25 Декабрь,2022', image: '/assets/images/blog-post-06.png', tag: 'Дизайн интерьера', highlighted: false },
        { id: 7, title: 'Современные тенденции в дизайне интерьера', date: '28 Декабрь,2022', image: '/assets/images/blog-post-01.png', tag: 'Тренды', highlighted: false },
        { id: 8, title: 'Экологичные материалы для дома', date: '30 Декабрь,2022', image: '/assets/images/blog-post-02.png', tag: 'Экология', highlighted: false },
        { id: 9, title: 'Освещение в современном интерьере', date: '02 Январь,2023', image: '/assets/images/blog-post-03.png', tag: 'Освещение', highlighted: false }
      ]
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.blogPosts.length / this.postsPerPage)
    },
    paginatedPosts() {
      const start = (this.currentPage - 1) * this.postsPerPage
      const end = start + this.postsPerPage
      return this.blogPosts.slice(start, end)
    }
  },
  methods: {
    goToPage(page) { this.currentPage = page },
    nextPage() { if (this.currentPage < this.totalPages) this.currentPage++ }
  }
}
</script>

