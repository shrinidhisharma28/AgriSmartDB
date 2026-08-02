import {
    findAllHarvests,
    findHarvestById,
    createHarvestRepository,
    updateHarvestRepository,
    deleteHarvestRepository,
    findHarvestsQueryRepository
} from "../repositories/harvest.repository.js";

/**
 * Get all harvest records
 */
export const getAllHarvestsService = async () => {
    return await findAllHarvests();
};

/**
 * Get harvest by ID
 */
export const getHarvestByIdService = async (harvestId) => {
    return await findHarvestById(harvestId);
};

/**
 * Create harvest
 */
export const createHarvestService = async (data) => {
    return await createHarvestRepository(data);
};

/**
 * Update harvest
 */
export const updateHarvestService = async (harvestId, data) => {
    return await updateHarvestRepository(harvestId, data);
};

/**
 * Delete harvest
 */
export const deleteHarvestService = async (harvestId) => {
    return await deleteHarvestRepository(harvestId);
};

export const getHarvestsQueryService = async (queryParams) => {
    return await findHarvestsQueryRepository(queryParams);
};