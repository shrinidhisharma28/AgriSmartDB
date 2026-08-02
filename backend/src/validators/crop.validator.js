import { body, param } from "express-validator";

export const cropIdValidator = [
    param("id")
        .isUUID()
        .withMessage("Invalid crop ID.")
];

export const createCropValidator = [
    body("farm_id")
        .isUUID()
        .withMessage("Valid farm_id is required."),

    body("crop_master_id")
        .isUUID()
        .withMessage("Valid crop_master_id is required."),

    body("season")
        .optional()
        .isLength({ max: 50 })
        .withMessage("Season cannot exceed 50 characters."),

    body("field_area")
        .optional()
        .isFloat({ gt: 0 })
        .withMessage("Field area must be greater than zero."),

    body("sowing_date")
        .optional()
        .isISO8601()
        .withMessage("Invalid sowing date."),

    body("expected_harvest_date")
        .optional()
        .isISO8601()
        .withMessage("Invalid expected harvest date."),

    body("status")
        .optional()
        .isIn([
            "PLANNED",
            "SOWN",
            "GROWING",
            "HARVESTED",
            "FAILED"
        ])
        .withMessage("Invalid crop status."),

    body("notes")
        .optional()
        .isString()
];

export const updateCropValidator = [
    ...cropIdValidator,

    body("farm_id")
        .optional()
        .isUUID()
        .withMessage("Invalid farm_id."),

    body("crop_master_id")
        .optional()
        .isUUID()
        .withMessage("Invalid crop_master_id."),

    body("season")
        .optional()
        .isLength({ max: 50 }),

    body("field_area")
        .optional()
        .isFloat({ gt: 0 }),

    body("sowing_date")
        .optional()
        .isISO8601(),

    body("expected_harvest_date")
        .optional()
        .isISO8601(),

    body("status")
        .optional()
        .isIn([
            "PLANNED",
            "SOWN",
            "GROWING",
            "HARVESTED",
            "FAILED"
        ]),

    body("notes")
        .optional()
        .isString()
];