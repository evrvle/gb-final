<template>
  <div class="page-project-details">
    <section class="banner details-banner">
      <div class="banner-images">
        <img
          class="banner-photo"
          src="/assets/images/blog-details-banner.png"
          alt="Проект"
          width="2248"
          height="1500"
        >
      </div>
    </section>

    <main class="section blog-details">
      <div class="container details-grid" v-if="currentProject">
        <div class="details-main">
          <h1 class="details-title">{{ currentProject.title }}</h1>
          <figure class="details-image">
            <ProjectSlider
              :images="currentProject.gallery"
              :index="sliderIndex"
              :alt="currentProject.title"
              @update:index="sliderIndex = $event"
            />
          </figure>
          <div class="details-submeta">
            <span class="post-date">26 Декабрь,2022</span>
            <span class="details-cats">{{ currentProject.subtitle }}</span>
          </div>
          <article class="details-content">
            <p>
              В своей статье от 1994-го года журнал «Before & After» отследил фразу «Lorem ipsum ...» до философского трактата Цицерона О пределах добра и зла, написанного в 45 году до нашей эры на латинском языке.
            </p>
            <p>
              В оригинале текст выглядит так «Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit ...», и переводится как «Нет никого, кто любил бы свою боль, кто искал бы ее и хотел бы чтобы она была у него. Потому что это боль...»
            </p>
          </article>

          <section class="details-quote">
            <div class="quote-content">Какая-то умная и красивая цитата</div>
          </section>

          <section class="details-subblock">
            <h2 class="details-subtitle">Design sprints are great</h2>
            <p class="details-paragraph">
              В оригинале текст выглядит так «Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit ...», и переводится как «Нет никого, кто любил бы свою боль, кто искал бы ее и хотел бы чтобы она была у него. Потому что это боль...»
            </p>
            <div class="details-points">
              <div class="point"><span class="num">1</span><p>С того времени этот, похожий на латинский, текст стал стандартом в печатной промышленности для примеров шрифтов и текстов.</p></div>
              <div class="point"><span class="num">2</span><p>С того времени этот, похожий на латинский, текст стал стандартом в печатной промышленности для примеров шрифтов и текстов.</p></div>
              <div class="point"><span class="num">3</span><p>С того времени этот, похожий на латинский, текст стал стандартом в печатной промышленности для примеров шрифтов и текстов.</p></div>
            </div>
            <figure class="details-image">
              <img src="/assets/images/blog-details-img-1.png" alt="Кухня" width="1157" height="539">
            </figure>
            <p class="details-paragraph">
              В своей статье от 1994-го года журнал «Before & After» отследил фразу «Lorem ipsum ...» до философского трактата Цицерона О пределах добра и зла, написанного в 45 году до нашей эры на латинском языке.
            </p>
          </section>
        </div>

        <aside class="details-sidebar">
          <h3>Категории</h3>
          <div class="tags">
            <span class="tag-chip active">{{ currentProject.category }}</span>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ProjectSlider from '@/components/ProjectSlider.vue'
export default {
  name: 'ProjectDetailsPage',
  components: { ProjectSlider },
  props: { id: { type: [String, Number], required: false } },
  data() {
    return {
      currentProjectId: null,
      sliderIndex: 0
    }
  },
  computed: {
    ...mapGetters(['projectById']),
    currentProject() {
      const id = this.currentProjectId ?? 1
      return this.projectById(id)
    }
  },
  methods: {
    hydrateCurrentProjectId() {
      const fromProp = this.id
      const fromRoute = this.$route && this.$route.params ? this.$route.params.id : undefined
      const raw = fromProp ?? fromRoute
      const numeric = Number(raw)
      this.currentProjectId = !Number.isNaN(numeric) && numeric > 0 ? numeric : 1
      this.sliderIndex = 0
    }
  },
  watch: {
    id() { this.hydrateCurrentProjectId() },
    '$route.params.id'() { this.hydrateCurrentProjectId() }
  },
  mounted() { this.hydrateCurrentProjectId() }
}
</script>


