import { createWebHashHistory, createRouter } from "vue-router";
import { isLogin } from "../ts/use_verify";
import Home from "../views/Home.vue";
import Login from "../views/Login.vue";
import SignUp from "../views/SignUp.vue";
const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/signup", component: SignUp },
  {
    path: "/home",
    component: Home,
    beforeEnter: async (to: any, from: any, next: any) => {
      try {
        const res = await isLogin();
        if (res) {
          next();
        }
        next("/login");
      } catch (error) {
        console.log(error);
      }
    },
  },
  {
    path: "/admin",
    component: () => import("../views/back/Admin.vue"),
    children: [
      { path: "", redirect: "/admin/home" },
      { path: "home", component: () => import("../views/back/admin/Home.vue") },
      { path: "users", component: () => import("../views/back/admin/Users.vue") },
      { path: "communities", component: () => import("../views/back/admin/Communities.vue") },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
