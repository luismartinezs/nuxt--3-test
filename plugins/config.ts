import { defineNuxtPlugin, useRuntimeConfig } from "nuxt/app";

// If you want to use the runtime config within any (custom) plugin, you can use useRuntimeConfig() inside of your defineNuxtPlugin function
export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()

  console.log('WE ARE IN PLUGIN');

  console.log('API base URL:', config.public.apiBase)
});
