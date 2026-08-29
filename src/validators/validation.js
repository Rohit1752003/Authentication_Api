import { z } from "zod";

const registerSchema = z.object({
    username: z.string().trim().min(3),
    email: z.string().trim().email(),
    password: z.string().min(6)
});


const forgotPasswordSchema = z.object({
    email: z.string().trim().email("Invalid email")
});

const resetPasswordSchema = z.object({
    newPassword: z.string().min(
        6,
        "Password must be at least 6 characters"
    )
});

export {
    registerSchema,
    forgotPasswordSchema,
    resetPasswordSchema
};