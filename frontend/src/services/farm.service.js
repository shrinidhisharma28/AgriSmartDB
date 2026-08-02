import api from "./api";

/*
 * Get all farms
 */
export const getAllFarms = async () => {

    const response = await api.get("/farms");

    return response.data;

};

/*
 * Search / Filter / Pagination
 */
export const queryFarms = async (params) => {

    const response = await api.get("/farms/query", {

        params

    });

    return response.data;

};

/*
 * Get farm by id
 */
export const getFarmById = async (farmId) => {

    const response = await api.get(

        `/farms/${farmId}`

    );

    return response.data;

};

/*
 * Create farm
 */
export const createFarm = async (farmData) => {

    const response = await api.post(

        "/farms",

        farmData

    );

    return response.data;

};

/*
 * Update farm
 */
export const updateFarm = async (farmId, farmData) => {

    const response = await api.put(

        `/farms/${farmId}`,

        farmData

    );

    return response.data;

};

/*
 * Delete farm
 */
export const deleteFarm = async (farmId) => {

    const response = await api.delete(

        `/farms/${farmId}`

    );

    return response.data;

};

