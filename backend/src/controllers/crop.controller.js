import ApiResponse from "../utils/apiResponse.js";

import {
    getAllCropsService,
    getCropByIdService,
    createCropService,
    updateCropService,
    deleteCropService,
    getCropsQueryService
} from "../services/crop.service.js";

export const getAllCrops = async (req, res, next) => {
    try {
        const crops = await getAllCropsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                "Crops fetched successfully.",
                crops
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getCropById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const crop = await getCropByIdService(id);

        if (!crop) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    "Crop not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                crop,
                "Crop fetched successfully."
                
            )
        );
    } catch (error) {
        next(error);
    }
};

export const createCrop = async (req, res, next) => {
    try {
        const crop = await createCropService(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                crop,
                "Crop created successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const updateCrop = async (req, res, next) => {
    try {
        const { id } = req.params;

        const crop = await updateCropService(id, req.body);

        if (!crop) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    "Crop not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                crop,
                "Crop updated successfully."
                
            )
        );
    } catch (error) {
        next(error);
    }
};

export const deleteCrop = async (req, res, next) => {
    try {
        const { id } = req.params;

        const crop = await deleteCropService(id);

        if (!crop) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    "Crop not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                crop,
                "Crop deleted successfully."
                
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getCropsQuery=async(req,res,next)=>{

    try{

        const data=
        await getCropsQueryService(req.query);

        return res.status(200).json(

            new ApiResponse(

                200,
                data,
                "Crop query executed successfully."

            )

        );

    }

    catch(error){

        next(error);

    }

};