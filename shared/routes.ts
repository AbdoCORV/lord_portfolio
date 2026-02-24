import { z } from 'zod';
import { teacherInfoSchema, centerSchema, testimonialSchema, contactInfoSchema } from './schema';

export const errorSchemas = {
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  site: {
    getData: {
      method: 'GET' as const,
      path: '/api/site-data' as const,
      responses: {
        200: z.object({
          teacher: teacherInfoSchema,
          centers: z.array(centerSchema),
          testimonials: z.array(testimonialSchema),
          contact: contactInfoSchema,
        }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type SiteDataResponse = z.infer<typeof api.site.getData.responses[200]>;
