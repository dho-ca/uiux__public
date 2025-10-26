import Vue from 'vue'
import Router from 'vue-router'
import Introduction from './views/Introduction'

Vue.use(Router)

export default new Router({
  // mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/',
      name: 'home',
      component: Introduction
    },
    {
      path: '/simplify',
      name: 'simplify',
      component: () => import(/* webpackChunkName: "design" */ './views/Simplify.vue')
    },
    {
      path: '/decide',
      name: 'decide',
      component: () => import(/* webpackChunkName: "design" */ './views/Decide.vue')
    },
    // {
    //   path: '/design',
    //   name: 'design',
    //   component: () => import(/* webpackChunkName: "design" */ './views/Design.vue')
    // },
    // {
    //   path: '/writing',
    //   name: 'writing',
    //   component: () => import(/* webpackChunkName: "writing" */ './views/Writing.vue')
    // },
    {
      path: '/code',
      name: 'code',
      component: () => import(/* webpackChunkName: "coding" */ './views/Coding.vue')
    },
    {
      path: '/personality',
      name: 'personality',
      component: () => import(/* webpackChunkName: "personality" */ './views/Personality.vue')
    },
    // {
    //   path: '/origin',
    //   name: 'origin',
    //   component: () => import(/* webpackChunkName: "origin" */ './views/Origin.vue')
    // },
    {
      path: '/projects',
      name: 'projects',
      component: () => import(/* webpackChunkName: "projects" */ './views/Projects.vue')
    },
    {
      path: '/education',
      name: 'education',
      component: () => import(/* webpackChunkName: "education" */ './views/Education.vue')
    },
    {
      path: '/userfirst',
      name: 'userfirst',
      component: () => import(/* webpackChunkName: "userfirst" */ './views/Userfirst.vue')
    },
    {
      path: '/congratulations',
      name: 'congratulations',
      component: () => import(/* webpackChunkName: "congratulations" */ './views/Congratulations.vue')
    },
    {
      path: '/reset',
      name: 'reset',
      component: () => import(/* webpackChunkName: "reset" */ './views/Reset.vue')
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import(/* webpackChunkName: "about" */ './views/About.vue')
    }
  ],
  // eslint-disable-next-line
  scrollBehavior (to, from, savedPosition) {
    return { x: 0, y: 0 }
  }
})
