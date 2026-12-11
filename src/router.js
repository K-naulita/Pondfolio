import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/about', component: () => import('./views/About.vue') },
    { path: '/code', component: () => import('./views/Code.vue') },
    { path: '/leadership', component: () => import('./views/Leadership.vue') },
    { path: '/design', component: () => import('./views/Design.vue') },
    { path: '/milestones', component: () => import('./views/Milestones.vue') },
    { path: '/contact', component: () => import('./views/Contact.vue') },
    { path: '/toolkit', component: () => import('./views/Toolkit.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, saved) {
    if (to.hash) {
      // the page transition runs out-in, so wait until the target is actually in the DOM
      return new Promise(resolve => {
        let tries = 0
        const timer = setInterval(() => {
          const found = document.querySelector(to.hash)
          if (!found && ++tries < 40) return
          clearInterval(timer)
          // jump straight there when arriving from another page; glide only within the home page
          resolve(found ? { el: to.hash, top: 12, behavior: from.path === to.path ? 'smooth' : 'auto' } : { top: 0 })
        }, 50)
      })
    }
    return saved || { top: 0 }
  }
})
