import { predictYieldService } from "../services/smartPrediction.service.js";

import ApiResponse from "../utils/apiResponse.js";

/**
 * Smart Yield Prediction
 */

export const predictYield = async (req, res, next) => {

    try {

        const result = await predictYieldService(

            req.body.crop_id

        );

        return res.status(200).json(

            new ApiResponse(

                200,

                result,

                "Yield prediction generated successfully."

            )

        );

    }

    catch(error){

        next(error);

    }

};