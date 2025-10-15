<template>
  <div class="page-blog-details">
    <section class="banner details-banner">
      <div class="banner-images">
        <img class="banner-photo" src="/assets/images/blog-details-banner.png" alt="Интерьер" width="2248" height="1500">
      </div>
    </section>
    <main class="section blog-details">
      <div class="container details-grid" v-if="currentPost">
        <div class="details-main">
          <h1 class="details-title">{{ currentPost.title }}</h1>
          <figure class="details-image">
            <img src="/assets/images/blog-details-img-2.png" :alt="currentPost.title" width="1157" height="478">
          </figure>
          <div class="details-submeta">
            <span class="post-date">{{ currentPost.date }}</span>
            <span class="details-cats">Интерьер / Домой / Декор</span>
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
          <h3>Тэги</h3>
          <div class="tags">
            <button class="tag-chip" :class="{ active: !selectedTag }" @click="selectTag('')">Все</button>
            <button v-for="tag in uniqueTags" :key="tag" class="tag-chip" :class="{ active: selectedTag === tag }" @click="selectTag(tag)">{{ tag }}</button>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'BlogDetailsPage',
  props: {
    id: { type: [String, Number], required: false }
  },
  data() {
    return {
      selectedTag: '',
      currentPostId: null,
      blogPosts: [
        { id: 1, title: 'Создадим лучший макет перепланировки', date: '26 Декабрь,2022', image: '/assets/images/blog-post-01.png', tag: 'Дизайн кухни', highlighted: false },
        { id: 2, title: 'Лучшие интерьерные идеи по низкой цене', date: '22 декабрь,2022', image: '/assets/images/blog-post-02.png', tag: 'Дизайн для жизни', highlighted: true },
        { id: 3, title: 'Лучшие интерьерные решения для офисов', date: '25 Декабрь,2022', image: '/assets/images/blog-post-03.png', tag: 'Дизайн Интерьера', highlighted: false },
        { id: 4, title: 'Создадим лучший макет перепланировки', date: '26 Декабрь,2022', image: '/assets/images/blog-post-04.png', tag: 'Дизайн кухни', highlighted: false },
        { id: 5, title: 'Лучшие интерьерные идеи по низкой цене', date: '22 Декабрь,2022', image: '/assets/images/blog-post-05.png', tag: 'Дизайн для жизни', highlighted: false },
        { id: 6, title: 'Лучшие интерьерные решения для офисов', date: '25 Декабрь,2022', image: '/assets/images/blog-post-06.png', tag: 'Дизайн интерьера', highlighted: false },
        { id: 7, title: 'Создадим лучший макет перепланировки', date: '26 Декабрь,2022', image: '/assets/images/blog-post-01.png', tag: 'Дизайн кухни', highlighted: false },
        { id: 8, title: 'Лучшие интерьерные идеи по низкой цене', date: '22 Декабрь,2022', image: '/assets/images/blog-post-02.png', tag: 'Дизайн для жизни', highlighted: false },
        { id: 9, title: 'Лучшие интерьерные решения для офисов', date: '25 Декабрь,2022', image: '/assets/images/blog-post-03.png', tag: 'Дизайн интерьера', highlighted: false }
      ]
    }
  },
  computed: {
    uniqueTags() {
      const set = new Set(this.blogPosts.map(p => p.tag))
      return Array.from(set)
    },
    currentPost() {
      const id = this.currentPostId ?? 1
      return this.blogPosts.find(p => p.id === id) || this.blogPosts[0]
    }
  },
  methods: {
    selectTag(tag) { this.selectedTag = tag || '' },
    hydrateCurrentPostId() {
      const fromProp = this.id
      const fromRoute = this.$route && this.$route.params ? this.$route.params.id : undefined
      const raw = fromProp ?? fromRoute
      const numeric = Number(raw)
      this.currentPostId = !Number.isNaN(numeric) && numeric > 0 ? numeric : 1
    }
  },
  watch: {
    id() { this.hydrateCurrentPostId() },
    '$route.params.id'() { this.hydrateCurrentPostId() }
  },
  mounted() { this.hydrateCurrentPostId() }
}
</script>
