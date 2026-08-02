import { body, param } from "express-validator";

export const yieldPredictionIdValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid prediction ID.")
];

export const createYieldPredictionValidator = [
    body("crop_id")
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("predicted_yield")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Predicted yield must be greater than or equal to 0."),

    body("confidence_score")
        .optional()
        .isFloat({ min: 0, max: 100 })
        .withMessage("Confidence score must be between 0 and 100."),

    body("model_version")
        .optional()
        .isString()
        .withMessage("Model version must be a string.")
];

export const updateYieldPredictionValidator = [
    ...yieldPredictionIdValidator,

    body("crop_id")
        .optional()
        .isUUID()
        .withMessage("Valid crop ID is required."),

    body("predicted_yield")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Predicted yield must be greater than or equal to 0."),

    body("confidence_score")
        .optional()
        .isFloat({ min: 0, max: 100 })
        .withMessage("Confidence score must be between 0 and 100."),

    body("model_version")
        .optional()
        .isString()
        .withMessage("Model version must be a string.")
];