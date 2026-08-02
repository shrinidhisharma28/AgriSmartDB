import { body, param } from "express-validator";

export const harvestIdValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid harvest ID.")
];

export const createHarvestValidator = [
    body("crop_id")
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("harvest_date")
        .optional()
        .isISO8601()
        .withMessage("Harvest date must be a valid date."),

    body("yield_quantity")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Yield quantity must be greater than or equal to 0."),

    body("market_price")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Market price must be greater than or equal to 0."),

    body("remarks")
        .optional()
        .isString()
        .withMessage("Remarks must be a string.")
];

export const updateHarvestValidator = [
    ...harvestIdValidator,

    body("crop_id")
        .optional()
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("harvest_date")
        .optional()
        .isISO8601()
        .withMessage("Harvest date must be a valid date."),

    body("yield_quantity")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Yield quantity must be greater than or equal to 0."),

    body("market_price")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Market price must be greater than or equal to 0."),

    body("remarks")
        .optional()
        .isString()
        .withMessage("Remarks must be a string.")
];