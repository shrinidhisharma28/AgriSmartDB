import { body, param } from "express-validator";

export const irrigationIdValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid irrigation ID.")
];

export const createIrrigationValidator = [
    body("crop_id")
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("irrigation_date")
        .isISO8601()
        .withMessage("Valid irrigation date is required."),

    body("irrigation_method")
        .optional()
        .isString()
        .withMessage("Irrigation method must be a string."),

    body("water_quantity")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Water quantity must be greater than or equal to 0."),

    body("remarks")
        .optional()
        .isString()
        .withMessage("Remarks must be a string.")
];

export const updateIrrigationValidator = [
    ...irrigationIdValidator,

    body("crop_id")
        .optional()
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("irrigation_date")
        .optional()
        .isISO8601()
        .withMessage("Valid irrigation date is required."),

    body("irrigation_method")
        .optional()
        .isString()
        .withMessage("Irrigation method must be a string."),

    body("water_quantity")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Water quantity must be greater than or equal to 0."),

    body("remarks")
        .optional()
        .isString()
        .withMessage("Remarks must be a string.")
];