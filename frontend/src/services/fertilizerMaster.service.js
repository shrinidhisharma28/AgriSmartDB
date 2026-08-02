import api from "./api";

/*
 * Get all fertilizer masters
 */
export const getAllFertilizerMasters = async () => {

    const response = await api.get("/fertilizer-master");

    return response.data;

};

/*
 * Get fertilizer master by id
 */
export const getFertilizerMasterById = async (id) => {

    const response = await api.get(

        `/fertilizer-master/${id}`

    );

    return response.data;

};

/*
 * Create fertilizer master
 */
export const createFertilizerMaster = async (data) => {

    const response = await api.post(

        "/fertilizer-master",

        data

    );

    return response.data;

};

/*
 * Update fertilizer master
 */
export const updateFertilizerMaster = async (

    id,

    data

) => {

    const response = await api.put(

        `/fertilizer-master/${id}`,

        data

    );

    return response.data;

};

/*
 * Delete fertilizer master
 */
export const deleteFertilizerMaster = async (id) => {

    const response = await api.delete(

        `/fertilizer-master/${id}`

    );

    return response.data;

};