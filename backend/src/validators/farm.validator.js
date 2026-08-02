import { body, param } from "express-validator";

export const createFarmValidator = [
    body("farm_name")
        .trim()
        .notEmpty()
        .withMessage("Farm name is required.")
        .isLength({ min: 3, max: 100 })
        .withMessage("Farm name must be between 3 and 100 characters."),

    body("owner_name")
        .trim()
        .notEmpty()
        .withMessage("Owner name is required.")
        .isLength({ min: 3, max: 100 })
        .withMessage("Owner name must be between 3 and 100 characters."),

    body("contact_number")
        .optional()
        .isLength({ min: 10, max: 15 })
        .withMessage("Contact number must be between 10 and 15 digits."),

    body("email")
        .optional()
        .isEmail()
        .withMessage("Please provide a valid email address."),

    body("location")
        .optional()
        .isLength({ max: 255 })
        .withMessage("Location cannot exceed 255 characters."),

    body("total_area")
        .notEmpty()
        .withMessage("Total area is required.")
        .isFloat({ gt: 0 })
        .withMessage("Total area must be greater than zero."),

    body("soil_type")
        .optional()
        .isIn([
            "SANDY",
            "CLAY",
            "LOAM",
            "SILT",
            "PEAT",
            "CHALK"
        ])
        .withMessage("Invalid soil type.")
];

export const farmIdValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid farm ID.")
];

export const updateFarmValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid farm ID."),

    body("farm_name")
        .optional()
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage("Farm name must be between 3 and 100 characters."),

    body("owner_name")
        .optional()
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage("Owner name must be between 3 and 100 characters."),

    body("contact_number")
        .optional()
        .isLength({ min: 10, max: 15 })
        .withMessage("Contact number must be between 10 and 15 digits."),

    body("email")
        .optional()
        .isEmail()
        .withMessage("Please provide a valid email address."),

    body("location")
        .optional()
        .isLength({ max: 255 })
        .withMessage("Location cannot exceed 255 characters."),

    body("total_area")
        .optional()
        .isFloat({ gt: 0 })
        .withMessage("Total area must be greater than zero."),

    body("soil_type")
        .optional()
        .isIn([
            "SANDY",
            "CLAY",
            "LOAM",
            "SILT",
            "PEAT",
            "CHALK"
        ])
        .withMessage("Invalid soil type.")
];