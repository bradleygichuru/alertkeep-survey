import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    env: {
      DATABASE_URL: 'postgresql://hizitickets-blog_owner:npg_NsxnO3pF0ktD@ep-hidden-base-a883aaa2-pooler.eastus2.azure.neon.tech/alertkeep?sslmode=require&channel_binding=require',
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
})
