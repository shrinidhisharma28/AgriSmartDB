import api from "./api";

export const getDashboardSummary = async () => {

    const response = await api.get("/dashboard/summary");

    return response.data;

};

export const getCropStatus = async () => {

    const response = await api.get("/dashboard/crop-status");

    return response.data;

};

export const getHarvestStatistics = async () => {

    const response = await api.get("/dashboard/harvest-statistics");

    return response.data;

};

export const getIrrigationStatistics = async () => {

    const response = await api.get("/dashboard/irrigation-statistics");

    return response.data;

};

export const getFertilizerStatistics = async () => {

    const response = await api.get("/dashboard/fertilizer-statistics");

    return response.data;

};

export const getPredictionStatistics = async () => {

    const response = await api.get("/dashboard/prediction-statistics");

    return response.data;

};