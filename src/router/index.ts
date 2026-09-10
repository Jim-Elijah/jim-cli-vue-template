import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('@/views/AboutView.vue'),
    },
    {
      path: '/pokemon',
      component: () => import('@/views/PokemonGrid.vue'), // Grid列表页
    },
    { path: '/pokemon/:id', component: () => import('@/views/PokemonDetail.vue') }, // 详情页
    { path: '/list', component: () => import('@/views/PokemonList.vue') }, // 列表页
  ],
});

export default router;
