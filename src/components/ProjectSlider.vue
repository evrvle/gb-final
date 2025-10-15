<template>
  <div class="project-slider">
    <div class="slider-main">
      <img :src="currentImage" :alt="alt" width="1157" height="478">
    </div>
    <div class="slider-thumbs">
      <button
        v-for="(img, i) in images"
        :key="img + i"
        class="thumb"
        :class="{ active: i === index }"
        @click="$emit('update:index', i)"
        :aria-label="'Показать изображение ' + (i + 1)"
      >
        <img :src="img" :alt="alt + ' превью ' + (i + 1)" width="120" height="80">
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProjectSlider',
  props: {
    images: { type: Array, required: true },
    index: { type: Number, required: true },
    alt: { type: String, required: true }
  },
  emits: ['update:index'],
  computed: {
    currentImage() { return this.images[this.index] || this.images[0] }
  }
}
</script>



