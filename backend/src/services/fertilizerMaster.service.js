import {
    getAllFertilizerMastersRepository,
    getFertilizerMasterByIdRepository,
    createFertilizerMasterRepository,
    updateFertilizerMasterRepository,
    deleteFertilizerMasterRepository
} from "../repositories/fertilizerMaster.repository.js";

/**
 * Get all fertilizer masters
 */
export const getAllFertilizerMastersService = async () => {

    return await getAllFertilizerMastersRepository();

};

/**
 * Get fertilizer master by ID
 */
export const getFertilizerMasterByIdService = async (id) => {

    return await getFertilizerMasterByIdRepository(id);

};

/**
 * Create fertilizer master
 */
export const createFertilizerMasterService = async (data) => {

    return await createFertilizerMasterRepository(data);

};

/**
 * Update fertilizer master
 */
export const updateFertilizerMasterService = async (
    id,
    data
) => {

    return await updateFertilizerMasterRepository(
        id,
        data
    );

};

/**
 * Delete fertilizer master
 */
export const deleteFertilizerMasterService = async (id) => {

    return await deleteFertilizerMasterRepository(id);

};