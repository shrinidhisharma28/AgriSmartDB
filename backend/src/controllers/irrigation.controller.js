import {
    getAllIrrigationsService,
    getIrrigationByIdService,
    createIrrigationService,
    updateIrrigationService,
    deleteIrrigationService,
    getIrrigationsQueryService
} from "../services/irrigation.service.js";

import ApiResponse from "../utils/apiResponse.js";

/**
 * Get all irrigation records
 */
export const getAllIrrigations = async (req, res, next) => {
    try {
        const irrigations = await getAllIrrigationsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                irrigations,
                "Irrigation records fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Get irrigation by ID
 */
export const getIrrigationById = async (req, res, next) => {
    try {
        const irrigation = await getIrrigationByIdService(req.params.id);

        if (!irrigation) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Irrigation record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                irrigation,
                "Irrigation record fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Create irrigation
 */
export const createIrrigation = async (req, res, next) => {
    try {
        const irrigation = await createIrrigationService(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                irrigation,
                "Irrigation record created successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Update irrigation
 */
export const updateIrrigation = async (req, res, next) => {
    try {
        const irrigation = await updateIrrigationService(
            req.params.id,
            req.body
        );

        if (!irrigation) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Irrigation record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                irrigation,
                "Irrigation record updated successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Delete irrigation
 */
export const deleteIrrigation = async (req, res, next) => {
    try {
        const irrigation = await deleteIrrigationService(req.params.id);

        if (!irrigation) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Irrigation record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                irrigation,
                "Irrigation record deleted successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getIrrigationsQuery = async(req,res,next)=>{

    try{

        const data=await getIrrigationsQueryService(req.query);

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Irrigation query executed successfully."
            )
        );

    }catch(error){

        next(error);

    }

};