import {createRouter, createWebHistory} from "vue-router";
import {routes} from "@/constants/routes.ts";

const router = createRouter({
    history: createWebHistory(),
    routes: routes
});

export default router;