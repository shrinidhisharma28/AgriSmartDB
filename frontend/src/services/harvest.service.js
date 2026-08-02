import api from "./api";

/*
 * Get all harvests
 */
export const getAllHarvests = async () => {

    const response = await api.get("/harvests");

    return response.data;

};

/*
 * Query harvests
 */
export const queryHarvests = async (params) => {

    const response = await api.get("/harvests/query", {

        params

    });

    return response.data;

};

/*
 * Get by ID
 */
export const getHarvestById = async (id) => {

    const response = await api.get(

        `/harvests/${id}`

    );

    return response.data;

};

/*
 * Create
 */
export const createHarvest = async (data) => {

    const response = await api.post(

        "/harvests",

        data

    );

    return response.data;

};

/*
 * Update
 */
export const updateHarvest = async (id,data) => {

    const response = await api.put(

        `/harvests/${id}`,

        data

    );

    return response.data;

};

/*
 * Delete
 */
export const deleteHarvest = async (id) => {

    const response = await api.delete(

        `/harvests/${id}`

    );

    return response.data;

};