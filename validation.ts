import {z} from "zod";
export const loginSchema=z.object({email:z.string().email(),password:z.string().min(8),role:z.enum(["PLATFORM_ADMIN","OWNER","PROJECT_MANAGER","MEMBER"])});
export const projectSchema=z.object({name:z.string().trim().min(3).max(80),organization:z.string().trim().min(2).max(80),description:z.string().trim().max(500).optional()});
export type ProjectInput=z.infer<typeof projectSchema>;
