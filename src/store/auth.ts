import { defineStore } from "pinia";
import { ref, reactive, computed } from "vue";
import { useApi } from "../api";
import { ApiUrls } from "../api/apis";

const api = useApi();

interface User {
  email: string;
}

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(localStorage.getItem("token"));
  const user = ref<User | null>(null);

  const isLoggedIn = computed(() => !!token.value);

  const formState = reactive({
    email: "",
    password: "",
    role: null as string | null,
  });
  async function login() {
    const response = await api.postRequest(ApiUrls.ADMIN_AUTH_LOGIN, {
      email: formState.email,
      password: formState.password,
    });
    const tokenFromBackend = response.data.access_token;

    if (!tokenFromBackend) {
      throw new Error("Token yoki role backenddan kelmadi!");
    }

    token.value = tokenFromBackend;
    user.value = {
      email: formState.email,
    };

    localStorage.setItem("token", tokenFromBackend);

    return true;
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem("token");
    formState.email = "";
    formState.password = "";
    formState.role = null;
  }

  return {
    token,
    user,
    isLoggedIn,
    formState,
    login,
    logout,
  };
});
