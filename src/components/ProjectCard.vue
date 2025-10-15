<template>
  <div :class="['project-card', cardClass]">
    <img :src="project.image" :alt="project.title" width="548" height="525">
    <div class="project-caption">
      <div>
        <h3 class="project-title">{{ project.title }}</h3>
        <div class="project-subtitle">{{ project.subtitle }}</div>
      </div>
      <router-link
        class="project-link"
        :to="`/project/${project.id}`"
        :aria-label="'Подробнее о проекте ' + project.title"
      >
        <img src="/assets/icons/button-project.svg" alt="" width="52" height="52">
      </router-link>
    </div>
  </div>
  
</template>
<script>
export default {
  name: 'ProjectCard',
  props: {
    project: { type: Object, required: true },
    cardClass: { type: String, required: false, default: '' }
  }
}
</script>



