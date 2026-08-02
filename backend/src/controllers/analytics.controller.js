import {
    getMonthlyHarvestService,
    getMonthlyWaterService,
    getTopFarmsService,
    getTopCropsService,
    getTopFertilizersService,
    getFarmPerformanceService,
    getPredictionComparisonService
} from "../services/analytics.service.js";

import ApiResponse from "../utils/apiResponse.js";

export const getMonthlyHarvest = async (req, res, next) => {
    try {
        const data = await getMonthlyHarvestService();

        return res.status(200).json(
            new ApiResponse(200, data, "Monthly harvest trend fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};

export const getMonthlyWater = async (req, res, next) => {
    try {
        const data = await getMonthlyWaterService();

        return res.status(200).json(
            new ApiResponse(200, data, "Monthly water usage fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};

export const getTopFarms = async (req, res, next) => {
    try {
        const data = await getTopFarmsService();

        return res.status(200).json(
            new ApiResponse(200, data, "Top farms fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};

export const getTopCrops = async (req, res, next) => {
    try {
        const data = await getTopCropsService();

        return res.status(200).json(
            new ApiResponse(200, data, "Top cultivated crops fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};

export const getTopFertilizers = async (req, res, next) => {
    try {
        const data = await getTopFertilizersService();

        return res.status(200).json(
            new ApiResponse(200, data, "Top fertilizers fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};

export const getFarmPerformance = async (req, res, next) => {
    try {
        const data = await getFarmPerformanceService();

        return res.status(200).json(
            new ApiResponse(200, data, "Farm performance fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};

export const getPredictionComparison = async (req, res, next) => {
    try {
        const data = await getPredictionComparisonService();

        return res.status(200).json(
            new ApiResponse(200, data, "Prediction comparison fetched successfully.")
        );
    } catch (error) {
        next(error);
    }
};