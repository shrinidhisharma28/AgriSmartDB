import {
    getAllFertilizerApplicationsService,
    getFertilizerApplicationByIdService,
    createFertilizerApplicationService,
    updateFertilizerApplicationService,
    deleteFertilizerApplicationService,
    getFertilizerApplicationsQueryService
} from "../services/fertilizerApplication.service.js";

import ApiResponse from "../utils/apiResponse.js";

/**
 * Get all fertilizer applications
 */
export const getAllFertilizerApplications = async (req, res, next) => {
    try {
        const applications = await getAllFertilizerApplicationsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                applications,
                "Fertilizer application records fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Get fertilizer application by ID
 */
export const getFertilizerApplicationById = async (req, res, next) => {
    try {
        const application = await getFertilizerApplicationByIdService(req.params.id);

        if (!application) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Fertilizer application record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                application,
                "Fertilizer application record fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Create fertilizer application
 */
export const createFertilizerApplication = async (req, res, next) => {
    try {
        const application = await createFertilizerApplicationService(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                application,
                "Fertilizer application created successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Update fertilizer application
 */
export const updateFertilizerApplication = async (req, res, next) => {
    try {
        const application = await updateFertilizerApplicationService(
            req.params.id,
            req.body
        );

        if (!application) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Fertilizer application record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                application,
                "Fertilizer application updated successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Delete fertilizer application
 */
export const deleteFertilizerApplication = async (req, res, next) => {
    try {
        const application = await deleteFertilizerApplicationService(req.params.id);

        if (!application) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Fertilizer application record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                application,
                "Fertilizer application deleted successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getFertilizerApplicationsQuery=async(req,res,next)=>{

    try{

        const data=
        await getFertilizerApplicationsQueryService(req.query);

        return res.status(200).json(

            new ApiResponse(
                200,
                data,
                "Fertilizer application query executed successfully."
            )

        );

    }catch(error){

        next(error);

    }

};