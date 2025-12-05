import { z } from 'zod';

export const PostSchema = z.object({
    id: z.number().min(1, "La ID debe ser mayor a 0"),
    text: z.string().min(30, "La texto debe tener al menos 30 caracteres"),
    author: z.string().min(5, "Debe tener minimo 5 caracteres"),
    date: z.string().max(20, "formato debe ser 06-septiembre-2025"),
    country: z.string().min(3, "Debe tener minimo 3 caracteres"),
    city: z.string().min(3, "Debe tener minimo 3 caracteres"),
});

export type Post = z.infer<typeof PostSchema>;

export const LoginSchema = z.object({
    name: z.string().min(4, "minimo 4 caracteres"),
    email: z.string().email("Email inválido, debes tener un email válido ejemplo@gmail.com"),
    age: z.number().min(18, "debes ser mayor de edad"),
    password: z.string()
        .min(8, "La contraseña debe tener al menos 8 caracteres")
        .regex(/[a-z]/, "La contraseña debe contener una letra minúscula")
        .regex(/[A-Z]/, "La contraseña debe contener una letra mayúscula")
        .regex(/[0-9]/, "La contraseña debe contener un número")
        .regex(/[^A-Za-z0-9]/, "La contraseña debe contener un caracter especial"),
});

export type UserCredentials = z.infer<typeof LoginSchema>;
export type User = Pick<UserCredentials, 'name' | 'email' | 'age'>;
