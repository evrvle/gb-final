<template>
  <div class="project-grid">
    <ProjectCard
      v-for="(p, i) in projects"
      :key="p.id"
      :project="p"
      :cardClass="cardClassForIndex(i)"
    />
  </div>
</template>
<script>
import ProjectCard from './ProjectCard.vue'

export default {
  name: 'ProjectGrid',
  components: { ProjectCard },
  props: {
    projects: { type: Array, required: true }
  },
  methods: {
    cardClassForIndex(i) {
      const idx = (i % 4) + 1
      return `project-card-${idx}`
    }
  }
}
</script>



