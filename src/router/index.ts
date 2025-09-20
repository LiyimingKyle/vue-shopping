import { createRouter, createWebHashHistory} from 'vue-router'
import { useUserStore } from '@/stores/user.ts'
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Layout',
      component: () => import('@/views/layout/index.vue'),
      redirect: '/home',
      children: [
        {
          path: 'home',
          name: 'Home',
          component: () => import('@/views/layout/Home.vue')
        },
        {
          path: 'category',
          name: 'Category',
          component: () => import('@/views/layout/Category.vue')
        },
        {
          path: 'cart',
          name: 'Cart',
          component: () => import('@/views/layout/Cart.vue')
        },
        {
          path: 'user',
          name: 'User',
          component: () => import('@/views/layout/User.vue')
        }
      ]
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/login/index.vue')

    },
    {
      path: '/myorder',
      name: 'MyOrder',
      component: () => import('@/views/myorder/index.vue')
    },
    {
      path: '/pay',
      name: 'Pay',
      component: () => import('@/views/pay/index.vue')
    },
    {
      path: '/prodetail/:id',
      name: 'ProDetail',
      component: () => import('@/views/prodetail/index.vue')
    },
    {
      path: '/search',
      name: 'Search',
      component: () => import('@/views/search/index.vue')

    },
    {
      path: '/searchlist',
      name: 'List',
      component: () => import('@/views/search/list.vue')
    }

  ]
})
const authUrls = ['/pay', '/myorder']
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (!authUrls.includes(to.path)) {
    next()
  } else {
    if (userStore.userInfo.token) {
      next()
    } else {
      next('/login')
    }
  }
})
export default router
