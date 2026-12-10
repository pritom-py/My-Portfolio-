import {z} from 'zod'
export const inquiry=z.object({
  name:z.string().trim().min(2).max(100).regex(/^[^\u0000-\u001f\u007f]+$/),
  email:z.string().trim().email().max(254),
  subject:z.string().trim().min(3).max(140).regex(/^[^\u0000-\u001f\u007f]+$/),
  message:z.string().trim().min(20).max(4000),
  website:z.string().max(200).optional(),
}).strict()