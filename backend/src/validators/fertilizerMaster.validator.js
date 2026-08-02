import { body, param } from "express-validator";

/**
 * Validate Fertilizer Master ID
 */
export const fertilizerMasterIdValidator = [

    param("id")
        .isUUID()
        .withMessage("Invalid fertilizer master ID.")

];

/**
 * Create Fertilizer Master
 */
export const createFertilizerMasterValidator = [

    body("fertilizer_name")
        .trim()
        .notEmpty()
        .withMessage("Fertilizer name is required.")
        .isLength({ max: 100 })
        .withMessage("Fertilizer name cannot exceed 100 characters."),

    body("manufacturer")
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage("Manufacturer cannot exceed 100 characters."),

    body("nitrogen")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Nitrogen must be a valid number."),

    body("phosphorus")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Phosphorus must be a valid number."),

    body("potassium")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Potassium must be a valid number."),

    body("fertilizer_type")
        .optional()
        .trim()
        .isLength({ max: 50 })
        .withMessage("Fertilizer type cannot exceed 50 characters.")

];

/**
 * Update Fertilizer Master
 */
export const updateFertilizerMasterValidator = [

    ...fertilizerMasterIdValidator,

    body("fertilizer_name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Fertilizer name cannot be empty.")
        .isLength({ max: 100 })
        .withMessage("Fertilizer name cannot exceed 100 characters."),

    body("manufacturer")
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage("Manufacturer cannot exceed 100 characters."),

    body("nitrogen")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Nitrogen must be a valid number."),

    body("phosphorus")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Phosphorus must be a valid number."),

    body("potassium")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Potassium must be a valid number."),

    body("fertilizer_type")
        .optional()
        .trim()
        .isLength({ max: 50 })
        .withMessage("Fertilizer type cannot exceed 50 characters.")

];