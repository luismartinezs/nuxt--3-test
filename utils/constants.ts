// This works
export const IS_SERVER = process.server
export const IS_BROWSER = process.client

// THIS DOES NOT WORK
export const DEV = process.env.NUXT_PUBLIC_ENV === 'development'
export const PROD = process.env.NUXT_PUBLIC_ENV !== 'development'
export const ENV = process.env.NUXT_PUBLIC_ENV

// export const META_ENV = import.meta.env.NUXT_PUBLIC_ENV