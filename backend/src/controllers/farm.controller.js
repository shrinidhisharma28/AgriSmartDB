import ApiResponse from "../utils/apiResponse.js";

import {
    getAllFarmsService,
    createFarmService,
    getFarmByIdService,
    updateFarmService,
    deleteFarmService,
    getFarmsQueryService
} from "../services/farm.service.js";

export const getAllFarms = async (req, res, next) => {
    try {
        const farms = await getAllFarmsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                farms,
                "Farms fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const createFarm = async (req, res, next) => {
    try {
        const farm = await createFarmService(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                farm,
                "Farm created successfully.",
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getFarmById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const farm = await getFarmByIdService(id);

        if (!farm) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    "Farm not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                farm,
                "Farm fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const updateFarm = async (req, res, next) => {
    try {
        const { id } = req.params;

        const updatedFarm = await updateFarmService(id, req.body);

        if (!updatedFarm) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    "Farm not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                updatedFarm,
                "Farm updated successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const deleteFarm = async (req, res, next) => {
    try {
        const { id } = req.params;

        const deletedFarm = await deleteFarmService(id);

        if (!deletedFarm) {
            return res.status(404).json(
                new ApiResponse(
                    404,
                    "Farm not found."
                )
            );
        }

        return res.status(200).json(
            new ApiResponse(
                200,
                "Farm deleted successfully.",
                deletedFarm
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getFarmsQuery = async (req, res, next) => {
    try {
        const result = await getFarmsQueryService(req.query);

        return res.status(200).json(
            new ApiResponse(
                200,
                result,
                "Farm query executed successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};