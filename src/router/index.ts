import { createRouter, createWebHistory } from "vue-router";
import { defineAsyncComponent } from "vue";
const LogIn = defineAsyncComponent(() => import("../pages/auth/login.vue"));
const AdminLayout = defineAsyncComponent(
  () => import("../layouts/admin-layout.vue")
);
const Admin = defineAsyncComponent(() => import("../layouts/admin-layout.vue"));
const routes = [
  {
    path: "/",
    name: "LogIn",
    component: LogIn,
  },
  {
    path: "/admin-layout",
    name: "AdminLayout",
    component: AdminLayout,
    children: [
      {
        path: "admin",
        name: "Admin",
        component: Admin,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
