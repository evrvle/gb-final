import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Blog from '@/views/Blog.vue'
import BlogDetails from '@/views/BlogDetails.vue'
import ProjectsPage from '@/views/ProjectsPage.vue'
import ProjectDetails from '@/views/ProjectDetails.vue'
import NotFound from '@/views/NotFound.vue'
import store from '@/store'

const routes = [
  { path: '/', name: 'home', component: Home },
  // canonical redirects
  { path: '/projects', redirect: { name: 'project' } },
  { path: '/home', redirect: { name: 'home' } },
  // list pages with query->param normalization
  { path: '/project', name: 'project', component: ProjectsPage, beforeEnter: (to) => {
      const id = Number(to.query.id)
      if (!Number.isNaN(id)) {
        return { name: 'project-details', params: { id } }
      }
    }
  },
  { path: '/blog', name: 'blog', component: Blog, beforeEnter: (to) => {
      const id = Number(to.query.id)
      if (!Number.isNaN(id)) {
        return { name: 'blog-details', params: { id } }
      }
    }
  },
  // details pages with validation -> 404
  { path: '/project/:id', name: 'project-details', component: ProjectDetails, props: true, beforeEnter: (to) => {
      const id = Number(to.params.id)
      if (Number.isNaN(id) || id <= 0) return { name: 'not-found' }
      const exists = !!store.getters.projectById(id)
      if (!exists) return { name: 'not-found' }
    }
  },
  { path: '/blog/:id', name: 'blog-details', component: BlogDetails, props: true, beforeEnter: (to) => {
      const id = Number(to.params.id)
      if (Number.isNaN(id) || id <= 0) return { name: 'not-found' }
      // If blog posts are stored elsewhere, add existence check here when available
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...routes,
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

export default router
