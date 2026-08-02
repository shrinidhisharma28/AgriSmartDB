import api from "./api";

/*
 * Get all crops
 */
export const getAllCrops = async () => {

    const response = await api.get("/crops");

    return response.data;

};

/*
 * Query crops
 */
export const queryCrops = async (params) => {

    const response = await api.get(
        "/crops/query",
        {
            params
        }
    );

    return response.data;

};

/*
 * Get crop by ID
 */
export const getCropById = async (cropId) => {

    const response = await api.get(
        `/crops/${cropId}`
    );

    return response.data;

};

/*
 * Create crop
 */
export const createCrop = async (cropData) => {

    const response = await api.post(
        "/crops",
        cropData
    );

    return response.data;

};

/*
 * Update crop
 */
export const updateCrop = async (
    cropId,
    cropData
) => {

    const response = await api.put(
        `/crops/${cropId}`,
        cropData
    );

    return response.data;

};

/*
 * Delete crop
 */
export const deleteCrop = async (cropId) => {

    const response = await api.delete(
        `/crops/${cropId}`
    );

    return response.data;

};