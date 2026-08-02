import {
    findAllIrrigations,
    findIrrigationById,
    createIrrigationRepository,
    updateIrrigationRepository,
    deleteIrrigationRepository,
    findIrrigationsQueryRepository
} from "../repositories/irrigation.repository.js";

/**
 * Get all irrigation records
 */
export const getAllIrrigationsService = async () => {
    return await findAllIrrigations();
};

/**
 * Get irrigation by ID
 */
export const getIrrigationByIdService = async (irrigationId) => {
    return await findIrrigationById(irrigationId);
};

/**
 * Create irrigation
 */
export const createIrrigationService = async (data) => {
    return await createIrrigationRepository(data);
};

/**
 * Update irrigation
 */
export const updateIrrigationService = async (irrigationId, data) => {
    return await updateIrrigationRepository(irrigationId, data);
};

/**
 * Delete irrigation
 */
export const deleteIrrigationService = async (irrigationId) => {
    return await deleteIrrigationRepository(irrigationId);
};

export const getIrrigationsQueryService = async(queryParams)=>{
    return await findIrrigationsQueryRepository(queryParams);
};