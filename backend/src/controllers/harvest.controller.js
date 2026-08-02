import {
    getAllHarvestsService,
    getHarvestByIdService,
    createHarvestService,
    updateHarvestService,
    deleteHarvestService,
    getHarvestsQueryService
} from "../services/harvest.service.js";

import ApiResponse from "../utils/apiResponse.js";

/**
 * Get all harvest records
 */
export const getAllHarvests = async (req, res, next) => {
    try {
        const harvests = await getAllHarvestsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                harvests,
                "Harvest records fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Get harvest by ID
 */
export const getHarvestById = async (req, res, next) => {
    try {
        const harvest = await getHarvestByIdService(req.params.id);

        if (!harvest) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Harvest record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                harvest,
                "Harvest record fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Create harvest
 */
export const createHarvest = async (req, res, next) => {
    try {
        const harvest = await createHarvestService(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                harvest,
                "Harvest record created successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Update harvest
 */
export const updateHarvest = async (req, res, next) => {
    try {
        const harvest = await updateHarvestService(
            req.params.id,
            req.body
        );

        if (!harvest) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Harvest record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                harvest,
                "Harvest record updated successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

/**
 * Delete harvest
 */
export const deleteHarvest = async (req, res, next) => {
    try {
        const harvest = await deleteHarvestService(req.params.id);

        if (!harvest) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    null,
                    "Harvest record not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                harvest,
                "Harvest record deleted successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getHarvestsQuery = async (req,res,next)=>{

    try{

        const data =
            await getHarvestsQueryService(req.query);

        return res.status(200).json(

            new ApiResponse(
                200,
                data,
                "Harvest query executed successfully."
            )

        );

    }catch(error){

        next(error);

    }

};