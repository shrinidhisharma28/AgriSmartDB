import {
    findAllFertilizerApplications,
    findFertilizerApplicationById,
    createFertilizerApplicationRepository,
    updateFertilizerApplicationRepository,
    deleteFertilizerApplicationRepository,
    findFertilizerApplicationsQueryRepository
} from "../repositories/fertilizerApplication.repository.js";

/**
 * Get all fertilizer application records
 */
export const getAllFertilizerApplicationsService = async () => {
    return await findAllFertilizerApplications();
};

/**
 * Get fertilizer application by ID
 */
export const getFertilizerApplicationByIdService = async (
    applicationId
) => {
    return await findFertilizerApplicationById(applicationId);
};

/**
 * Create fertilizer application
 */
export const createFertilizerApplicationService = async (
    data
) => {
    return await createFertilizerApplicationRepository(data);
};

/**
 * Update fertilizer application
 */
export const updateFertilizerApplicationService = async (
    applicationId,
    data
) => {
    return await updateFertilizerApplicationRepository(
        applicationId,
        data
    );
};

/**
 * Delete fertilizer application
 */
export const deleteFertilizerApplicationService = async (
    applicationId
) => {
    return await deleteFertilizerApplicationRepository(
        applicationId
    );
};

export const getFertilizerApplicationsQueryService=async(queryParams)=>{

    return await findFertilizerApplicationsQueryRepository(queryParams);

};