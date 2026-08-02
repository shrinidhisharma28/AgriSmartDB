import {
    getAllFertilizerMastersService,
    getFertilizerMasterByIdService,
    createFertilizerMasterService,
    updateFertilizerMasterService,
    deleteFertilizerMasterService
} from "../services/fertilizerMaster.service.js";

import ApiResponse from "../utils/apiResponse.js";

/**
 * Get all fertilizer masters
 */
export const getAllFertilizerMasters = async (req, res, next) => {

    try {

        const fertilizers =
            await getAllFertilizerMastersService();

        return res.status(200).json(

            new ApiResponse(

                200,

                fertilizers,

                "Fertilizer masters fetched successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};

/**
 * Get fertilizer master by ID
 */
export const getFertilizerMasterById = async (req, res, next) => {

    try {

        const fertilizer =
            await getFertilizerMasterByIdService(req.params.id);

        if (!fertilizer) {

            return res.status(404).json(

                new ApiResponse(

                    404,

                    null,

                    "Fertilizer master not found."

                )

            );

        }

        return res.status(200).json(

            new ApiResponse(

                200,

                fertilizer,

                "Fertilizer master fetched successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};

/**
 * Create fertilizer master
 */
export const createFertilizerMaster = async (req, res, next) => {

    try {

        const fertilizer =
            await createFertilizerMasterService(req.body);

        return res.status(201).json(

            new ApiResponse(

                201,

                fertilizer,

                "Fertilizer master created successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};

/**
 * Update fertilizer master
 */
export const updateFertilizerMaster = async (req, res, next) => {

    try {

        const fertilizer =
            await updateFertilizerMasterService(

                req.params.id,

                req.body

            );

        if (!fertilizer) {

            return res.status(404).json(

                new ApiResponse(

                    404,

                    null,

                    "Fertilizer master not found."

                )

            );

        }

        return res.status(200).json(

            new ApiResponse(

                200,

                fertilizer,

                "Fertilizer master updated successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};

/**
 * Delete fertilizer master
 */
export const deleteFertilizerMaster = async (req, res, next) => {

    try {

        const fertilizer =
            await deleteFertilizerMasterService(req.params.id);

        if (!fertilizer) {

            return res.status(404).json(

                new ApiResponse(

                    404,

                    null,

                    "Fertilizer master not found."

                )

            );

        }

        return res.status(200).json(

            new ApiResponse(

                200,

                fertilizer,

                "Fertilizer master deleted successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};