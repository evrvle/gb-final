import { createStore } from 'vuex'

export default createStore({
  state: {
    // example: selected category for Projects page
    selectedProjectCategory: 'Все',
    projects: [
      { id: 1, title: 'Современная кухня', subtitle: 'Декор / Планировка', category: 'Кухня', cover: '/assets/images/project-01.png', gallery: ['/assets/images/project-01.png','/assets/images/project-02.png'] },
      { id: 2, title: 'Современная кухня', subtitle: 'Декор / Планировка', category: 'Кухня', cover: '/assets/images/project-02.png', gallery: ['/assets/images/project-02.png','/assets/images/project-01.png'] },
      { id: 3, title: 'Офис комфорт', subtitle: 'Интерьер / Офис', category: 'Офис', cover: '/assets/images/project-03.png', gallery: ['/assets/images/project-03.png','/assets/images/project-04.png'] },
      { id: 4, title: 'Уютный дом', subtitle: 'Интерьер / Домой', category: 'Домой', cover: '/assets/images/project-04.png', gallery: ['/assets/images/project-04.png','/assets/images/project-03.png'] }
    ]
  },
  mutations: {
    setSelectedProjectCategory(state, category) {
      state.selectedProjectCategory = category
    }
  },
  actions: {
    updateProjectCategory({ commit }, category) {
      commit('setSelectedProjectCategory', category)
    }
  },
  getters: {
    selectedProjectCategory: (state) => state.selectedProjectCategory,
    projectById: (state) => (id) => state.projects.find(p => p.id === Number(id)),
    allProjects: (state) => state.projects
  },
  modules: {}
})


