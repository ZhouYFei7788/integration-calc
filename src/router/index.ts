import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: '首页',
        component: () => import('../views/首页.vue')
    },
    {
        path: '/冷负荷计算',
        name: '冷负荷计算',
        component: () => import('../views/冷负荷计算.vue')
    },
    {
        path: '/气流组织',
        name: '气流组织',
        component: () => import('../views/气流组织.vue')
    },
    {
        path: '/能效分析',
        name: '能效分析',
        component: () => import('../views/能效分析.vue')
    },
    {
        path: '/制冷系统',
        name: '制冷系统',
        component: () => import('../views/制冷系统.vue')
    },
    {
        path: '/通风设计',
        name: '通风设计',
        component: () => import('../views/通风设计.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
