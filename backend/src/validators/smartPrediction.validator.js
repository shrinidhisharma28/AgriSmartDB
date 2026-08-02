import { body } from "express-validator";

export const predictYieldValidator=[

    body("crop_id")

        .notEmpty()

        .withMessage(

            "Crop ID is required."

        )

        .isUUID()

        .withMessage(

            "Invalid crop ID."

        )

];