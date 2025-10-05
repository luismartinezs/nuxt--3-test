// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxt/scripts', '@nuxt/ui'],
  runtimeConfig: {
    // The private keys which are only available within server-side
    apiSecret: '123',
    // Keys within public, will be also exposed to the client-side
    public: {
      apiBase: '/api',
      env: process.env.NUXT_PUBLIC_ENV
    }
  },
    app: {
    head: {
      meta: [
        ...(process.env.NUXT_PUBLIC_ENV !== 'production' ? [{ name: 'robots', content: 'noindex, nofollow' }] : [])
      ],
    }
  },
  plugins: [
    // './plugins/config.ts'
  ]
})