import {
    registerSchema,
    forgotPasswordSchema,
    resetPasswordSchema
} from "../validators/validation.js";


const registerUserSchema = (req, res, next) => {

    const result = registerSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Validation Error",
            errors: result.error.issues
        });
    }

    next();
};


const forgotPasswordValidate = (req, res, next) => {

    const result = forgotPasswordSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Validation Error",
            errors: result.error.issues
        });
    }

    next();
};


const resetPasswordValidate = (req, res, next) => {

    const result = resetPasswordSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Validation Error",
            errors: result.error.issues
        });
    }

    next();
};


export {
    registerUserSchema,
    forgotPasswordValidate,
    resetPasswordValidate
};