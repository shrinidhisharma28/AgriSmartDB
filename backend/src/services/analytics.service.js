import {
    getMonthlyHarvestRepository,
    getMonthlyWaterRepository,
    getTopFarmsRepository,
    getTopCropsRepository,
    getTopFertilizersRepository,
    getFarmPerformanceRepository,
    getPredictionComparisonRepository
} from "../repositories/analytics.repository.js";

export const getMonthlyHarvestService = async () => {
    return await getMonthlyHarvestRepository();
};

export const getMonthlyWaterService = async () => {
    return await getMonthlyWaterRepository();
};

export const getTopFarmsService = async () => {
    return await getTopFarmsRepository();
};

export const getTopCropsService = async () => {
    return await getTopCropsRepository();
};

export const getTopFertilizersService = async () => {
    return await getTopFertilizersRepository();
};

export const getFarmPerformanceService = async () => {
    return await getFarmPerformanceRepository();
};

export const getPredictionComparisonService = async () => {
    return await getPredictionComparisonRepository();
};