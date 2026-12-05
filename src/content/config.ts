import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    year: z.string().optional(),
    status: z.enum(['completed', 'in progress', 'experiment']).default('completed'),
  }),
});

export const collections = {
  projects: projectsCollection,
};
