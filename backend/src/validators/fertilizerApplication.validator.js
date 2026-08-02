import { body, param } from "express-validator";

export const fertilizerApplicationIdValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid application ID.")
];

export const createFertilizerApplicationValidator = [
    body("crop_id")
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("fertilizer_master_id")
        .isUUID()
        .withMessage("Valid fertilizer master ID is required."),

    body("quantity")
        .isFloat({ min: 0.01 })
        .withMessage("Quantity must be greater than 0."),

    body("application_date")
        .isISO8601()
        .withMessage("Valid application date is required."),

    body("remarks")
        .optional()
        .isString()
        .withMessage("Remarks must be a string.")
];

export const updateFertilizerApplicationValidator = [
    ...fertilizerApplicationIdValidator,

    body("crop_id")
        .optional()
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("fertilizer_master_id")
        .optional()
        .isUUID()
        .withMessage("Valid fertilizer master ID is required."),

    body("quantity")
        .optional()
        .isFloat({ min: 0.01 })
        .withMessage("Quantity must be greater than 0."),

    body("application_date")
        .optional()
        .isISO8601()
        .withMessage("Valid application date is required."),

    body("remarks")
        .optional()
        .isString()
        .withMessage("Remarks must be a string.")
];