import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/homeview.vue'
import test from '../views/test.vue'
import TrashMaze from '../views/TrashMaze.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
      path: '/',
      name: 'home',
      component: HomeView,
    }, {
      path: '/test',
      name: 'test',
      component: test,
    }, {
      path: '/trash-maze',
      name: 'trash-maze',
      component: TrashMaze,
    }],

},
)

export default router
