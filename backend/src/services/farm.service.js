import {
    findAllFarms,
    createFarmRepository,
    findFarmById,
    updateFarmRepository,
    deleteFarmRepository,
    findFarmsQueryRepository
} from "../repositories/farm.repository.js";


export const getAllFarmsService = async () => {
    return await findAllFarms();
};

export const createFarmService = async (farmData) => {
    return await createFarmRepository(farmData);
};

export const getFarmByIdService = async (farmId) => {
    return await findFarmById(farmId);
};

export const updateFarmService = async (farmId, farmData) => {
    return await updateFarmRepository(farmId, farmData);
};

export const deleteFarmService = async (farmId) => {
    return await deleteFarmRepository(farmId);
};

export const getFarmsQueryService = async (queryParams) => {
    return await findFarmsQueryRepository(queryParams);
};