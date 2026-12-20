import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema,
    }),
  },
})
