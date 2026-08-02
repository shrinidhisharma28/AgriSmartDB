import {
    getDashboardSummaryService,
    getCropStatusService,
    getHarvestStatisticsService,
    getIrrigationStatisticsService,
    getFertilizerStatisticsService,
    getPredictionStatisticsService
} from "../services/dashboard.service.js";

import ApiResponse from "../utils/apiResponse.js";

export const getDashboardSummary = async (req, res, next) => {
    try {
        const data = await getDashboardSummaryService();

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Dashboard summary fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getCropStatus = async (req, res, next) => {
    try {
        const data = await getCropStatusService();

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Crop status statistics fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getHarvestStatistics = async (req, res, next) => {
    try {
        const data = await getHarvestStatisticsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Harvest statistics fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getIrrigationStatistics = async (req, res, next) => {
    try {
        const data = await getIrrigationStatisticsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Irrigation statistics fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getFertilizerStatistics = async (req, res, next) => {
    try {
        const data = await getFertilizerStatisticsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Fertilizer statistics fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};

export const getPredictionStatistics = async (req, res, next) => {
    try {
        const data = await getPredictionStatisticsService();

        return res.status(200).json(
            new ApiResponse(
                200,
                data,
                "Prediction statistics fetched successfully."
            )
        );
    } catch (error) {
        next(error);
    }
};