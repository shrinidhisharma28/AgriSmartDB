import {
    getAllCropMastersRepository,
    getCropMasterByIdRepository
} from "../repositories/cropMaster.repository.js";

/*
 * Get all crop masters
 */
export const getAllCropMastersService = async () => {

    return await getAllCropMastersRepository();

};

/*
 * Get crop master by ID
 */
export const getCropMasterByIdService = async (cropMasterId) => {

    return await getCropMasterByIdRepository(cropMasterId);

};