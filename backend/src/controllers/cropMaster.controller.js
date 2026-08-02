import ApiResponse from "../utils/apiResponse.js";

import {
    getAllCropMastersService,
    getCropMasterByIdService
} from "../services/cropMaster.service.js";

/*
 * Get all crop masters
 */
export const getAllCropMasters = async (req, res, next) => {

    try {

        const cropMasters =
            await getAllCropMastersService();

        return res.status(200).json(

            new ApiResponse(

                200,

                cropMasters,

                "Crop masters fetched successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};

/*
 * Get crop master by ID
 */
export const getCropMasterById = async (req, res, next) => {

    try {

        const cropMaster =
            await getCropMasterByIdService(
                req.params.id
            );

        return res.status(200).json(

            new ApiResponse(

                200,

                cropMaster,

                "Crop master fetched successfully."

            )

        );

    }

    catch (error) {

        next(error);

    }

};