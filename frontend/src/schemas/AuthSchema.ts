import { z } from "zod";
import { emailRegex, passwordRegex } from "../utils/Regex";

export const createAccountSchema = z.object({
    first_name: z.string().min(1, "First name is required").min(2, "First name must be at least 2 characters").max(30, "First name must not be more than 30 characters"),
    last_name: z.string().min(1, "Last name is required").min(2, "Last name must be at least 2 characters").max(30, "Last name must not be more than 30 characters"),
    email: z.string().min(1, "Email is required").regex(emailRegex, "Invalid email address"),
    password: z.string().min(1, "Password is required").regex(passwordRegex, "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number and one special character"),
    confirm_password: z
        .string()
        .min(1, "Confirm password is required"),
    accept_terms: z.boolean().refine((value) => value, "Please accept the terms")
})
    .refine((data) => data.password === data.confirm_password, {
        message: "Passwords do not match",
        path: ["confirm_password"],
    });

export const loginAccountSchema = z.object({
    email: z.string().min(1, "Email is required").regex(emailRegex, "Invalid email address"),
    password: z.string().min(1, "Password is required"),
    remember_me: z.boolean().optional(),
});

export const forgotPasswordSchema = z.object({
    email: z.string().min(1, "Email is required").regex(emailRegex, "Invalid email address")
})