import {
    findAllCrops,
    findCropById,
    createCropRepository,
    updateCropRepository,
    deleteCropRepository,
    findCropsQueryRepository
} from "../repositories/crop.repository.js";

export const getAllCropsService = async () => {
    return await findAllCrops();
};

export const getCropByIdService = async (cropId) => {
    return await findCropById(cropId);
};

export const createCropService = async (cropData) => {
    return await createCropRepository(cropData);
};

export const updateCropService = async (cropId, cropData) => {
    return await updateCropRepository(cropId, cropData);
};

export const deleteCropService = async (cropId) => {
    return await deleteCropRepository(cropId);
};

export const getCropsQueryService=async(queryParams)=>{
    return await findCropsQueryRepository(queryParams);

};