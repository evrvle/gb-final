<template>
  <div class="page-projects">
    <section class="banner blog-banner">
      <div class="banner-images">
        <img
          class="banner-photo"
          src="/assets/images/banner-photo.png"
          alt="Проекты"
          width="2070"
          height="1380"
        >
      </div>
      <div class="banner-intro">
        <div class="banner-title">
          <h1>Проект</h1>
          <p>Домой / Проект</p>
        </div>
      </div>
    </section>

    <section class="section projects">
      <div class="container projects-inner">
        <div class="section-head centered">
          <h2>Наши проекты</h2>
          <p>Следите за нашими последними работами и идеями</p>
        </div>

        <div
          class="categories"
          role="tablist"
        >
          <button
            v-for="c in categories"
            :key="c"
            :class="['tag-chip', { active: selectedCategory === c }]"
            @click="selectCategory(c)"
          >
            {{ c }}
          </button>
        </div>

        <ProjectGrid :projects="paginatedProjects" />

        <div class="pagination">
          <button
            v-for="page in totalPages"
            :key="page"
            class="pagination-btn"
            :class="{ active: page === currentPage }"
            @click="goToPage(page)"
          >
            {{ page.toString().padStart(2, '0') }}
          </button>
          <button
            class="pagination-btn pagination-next"
            aria-label="Следующая страница"
            @click="nextPage"
          >
            <img
              src="/assets/icons/button-blog.svg"
              alt=""
              width="52"
              height="52"
            >
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
import ProjectGrid from '@/components/ProjectGrid.vue'

export default {
  name: 'ProjectsPage',
  components: { ProjectGrid },
  data() {
    return {
      selectedCategory: 'Все',
      currentPage: 1,
      perPage: 4,
      projects: [
        { id: 1, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-01.png', category: 'Кухня' },
        { id: 2, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-02.png', category: 'Кухня' },
        { id: 3, title: 'Офис комфорт', subtitle: 'Интерьер / Офис', image: '/assets/images/project-03.png', category: 'Офис' },
        { id: 4, title: 'Уютный дом', subtitle: 'Интерьер / Домой', image: '/assets/images/project-04.png', category: 'Домой' },
        // duplicated to form two pages per Figma-like pagination
        { id: 5, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-01.png', category: 'Кухня' },
        { id: 6, title: 'Современная кухня', subtitle: 'Декор / Планировка', image: '/assets/images/project-02.png', category: 'Кухня' },
        { id: 7, title: 'Офис комфорт', subtitle: 'Интерьер / Офис', image: '/assets/images/project-03.png', category: 'Офис' },
        { id: 8, title: 'Уютный дом', subtitle: 'Интерьер / Домой', image: '/assets/images/project-04.png', category: 'Домой' }
      ]
    }
  },
  computed: {
    categories() {
      const ordered = ['Все', 'Кухня', 'Домой', 'Офис']
      const present = new Set(['Все', ...this.projects.map(p => p.category)])
      return ordered.filter(x => present.has(x))
    },
    filteredProjects() {
      if (this.selectedCategory === 'Все') return this.projects
      return this.projects.filter(p => p.category === this.selectedCategory)
    },
    totalPages() {
      return Math.ceil(this.filteredProjects.length / this.perPage)
    },
    paginatedProjects() {
      const start = (this.currentPage - 1) * this.perPage
      return this.filteredProjects.slice(start, start + this.perPage)
    }
  },
  methods: {
    selectCategory(c) { this.selectedCategory = c; this.currentPage = 1 },
    goToPage(page) { this.currentPage = page },
    nextPage() { if (this.currentPage < this.totalPages) this.currentPage++ }
  }
}
</script>



