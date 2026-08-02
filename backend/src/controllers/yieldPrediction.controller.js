import {
    getAllYieldPredictionsService,
    getYieldPredictionByIdService,
    createYieldPredictionService,
    updateYieldPredictionService,
    deleteYieldPredictionService,
    getYieldPredictionsQueryService
} from "../services/yieldPrediction.service.js";

import ApiResponse from "../utils/apiResponse.js";

/**
 * Get all yield predictions
 */
export const getAllYieldPredictions = async (req, res, next) => {
    try {
        const predictions = await getAllYieldPredictionsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                predictions,
                "Yield predictions fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Get yield prediction by ID
 */
export const getYieldPredictionById = async (req, res, next) => {
    try {
        const prediction = await getYieldPredictionByIdService(req.params.id);

        if (!prediction) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Yield prediction not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                prediction,
                "Yield prediction fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Create yield prediction
 */
export const createYieldPrediction = async (req, res, next) => {
    try {
        const prediction = await createYieldPredictionService(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                prediction,
                "Yield prediction created successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Update yield prediction
 */
export const updateYieldPrediction = async (req, res, next) => {
    try {
        const prediction = await updateYieldPredictionService(
            req.params.id,
            req.body
        );

        if (!prediction) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Yield prediction not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                prediction,
                "Yield prediction updated successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Delete yield prediction
 */
export const deleteYieldPrediction = async (req, res, next) => {
    try {
        const prediction = await deleteYieldPredictionService(req.params.id);

        if (!prediction) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Yield prediction not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                prediction,
                "Yield prediction deleted successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getYieldPredictionsQuery = async(req,res,next)=>{

    try{

        const data=
            await getYieldPredictionsQueryService(req.query);

        return res.status(200).json(

            new ApiResponse(
                200,
                data,
                "Yield prediction query executed successfully."
            )

        );

    }catch(error){

        next(error);

    }

};