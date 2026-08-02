import {
    getDashboardSummaryRepository,
    getCropStatusRepository,
    getHarvestStatisticsRepository,
    getIrrigationStatisticsRepository,
    getFertilizerStatisticsRepository,
    getPredictionStatisticsRepository
} from "../repositories/dashboard.repository.js";

export const getDashboardSummaryService = async () => {
    return await getDashboardSummaryRepository();
};

export const getCropStatusService = async () => {
    return await getCropStatusRepository();
};

export const getHarvestStatisticsService = async () => {
    return await getHarvestStatisticsRepository();
};

export const getIrrigationStatisticsService = async () => {
    return await getIrrigationStatisticsRepository();
};

export const getFertilizerStatisticsService = async () => {
    return await getFertilizerStatisticsRepository();
};

export const getPredictionStatisticsService = async () => {
    return await getPredictionStatisticsRepository();
};