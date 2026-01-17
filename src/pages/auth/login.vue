<template>
  <div class="flex flex-col md:flex-row h-screen">
    <div class="w-full md:w-1/2 flex items-center justify-center bg-sky-50 p-6">
      <img
        src="../../../public/login_img.png"
        alt="Login illustration"
        class="w-2/3 max-w-[350px] object-contain"
      />
    </div>
    <div
      class="w-full md:w-1/2 flex flex-col justify-center items-start px-[180px] bg-white p-6"
    >
      <p class="text-[35px] font-semibold">Kirish</p>
      <a-form
        class="w-full mt-8"
        :model="authStore.formState"
        name="basic"
        autocomplete="off"
        @finish="onFinish"
      >
        <a-form-item
          placeholder="Email"
          name="email"
          :rules="[{ required: true, message: 'Please input your username!' }]"
        >
          <a-input
            placeholder="Email"
            size="large"
            v-model:value="authStore.formState.email"
          />
        </a-form-item>

        <a-form-item
          name="password"
          :rules="[{ required: true, message: 'Please input your password!' }]"
        >
          <a-input-password
            size="large"
            class="mt-4"
            placeholder="Password"
            v-model:value="authStore.formState.password"
          />
        </a-form-item>
        <a-form-item
          name="role"
          :rules="[{ required: true, message: 'Please select your role!' }]"
        >
          <a-select
            v-model:value="authStore.formState.role"
            placeholder="Select your role"
            class="w-full"
          >
            <a-select-option value="student">Student</a-select-option>
            <a-select-option value="teacher">Teacher</a-select-option>
            <a-select-option value="admin">Admin</a-select-option>
          </a-select>
        </a-form-item>
        <a-button
          class="w-full hover:opacity-80 transition-all"
          style="
            background-color: #52a37b;
            color: white;
            font-size: 16px;
            font-weight: 500;
            height: 40px;
          "
          html-type="submit"
          >Kirish</a-button
        >
      </a-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { message } from "ant-design-vue";
import router from "../../router";
import { useAuthStore } from "../../store/auth";

const authStore = useAuthStore();

const onFinish = async () => {
  console.log("Form state before login:", authStore.formState);
  const success = await authStore.login();

  if (success) {
    const role = authStore.formState.role;
    if (role === "admin") {
      router.push("/admin-layout");
    } else if (role === "teacher") {
      router.push("/");
    } else if (role === "student") {
      router.push("/");
    }
  } else {
    message.error("Login failed! Check credentials.");
  }
};
</script>

<style scoped></style>
