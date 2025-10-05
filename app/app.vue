<!-- On client-side, only keys in runtimeConfig.public and runtimeConfig.app (which is used by Nuxt internally) are available, and the object is both writable and reactive -->
<!-- On server-side, the entire runtime config is available, but it is read-only to avoid context sharing -->
<script setup>
import { DEV, PROD, IS_SERVER, IS_BROWSER, ENV } from "../utils/constants";
const runtimeConfig = useRuntimeConfig();

// console.log('Runtime config:', runtimeConfig)
// if (import.meta.server) {
//   console.log('API secret:', runtimeConfig.apiSecret)
// }

// undefined
console.log("process.env.NUXT_PUBLIC_ENV", process.env.NUXT_PUBLIC_ENV);

console.log("DEV", DEV);
</script>

<template>
  <div class="bg-black">
    <!-- {{runtimeConfig.apiSecret}} -->
    <div>runtimeConfig.public.apiBase: {{ runtimeConfig.public.apiBase }}</div>
    <!-- Cant just read process in template -->
    <!-- MY_ENV_VAR: {{process.env.MY_ENV_VAR}} -->
    <!-- NUXT_PUBLIC_MY_ENV_VAR: {{process.env.NUXT_PUBLIC_MY_ENV_VAR}} -->
    <div>DEV: {{ DEV }}</div>
    <div>PROD: {{ PROD }}</div>
    <!-- META_ENV: {{META_ENV}} -->
    <div>IS_SERVER: {{ IS_SERVER }}</div>
    <div>IS_BROWSER: {{ IS_BROWSER }}</div>
    <div>ENV: {{ ENV }}</div>
    <div>runtimeConfig.public.env: {{ runtimeConfig.public.env }}</div>
  </div>
</template>
