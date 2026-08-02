import api from "./api";

/*
 * Get all fertilizer applications
 */
export const getAllFertilizerApplications = async () => {

    const response = await api.get(
        "/fertilizer-applications"
    );

    return response.data;

};

/*
 * Query fertilizer applications
 */
export const queryFertilizerApplications = async (params) => {

    const response = await api.get(
        "/fertilizer-applications/query",
        {
            params
        }
    );

    return response.data;

};

/*
 * Get by ID
 */
export const getFertilizerApplicationById = async (id) => {

    const response = await api.get(
        `/fertilizer-applications/${id}`
    );

    return response.data;

};

/*
 * Create
 */
export const createFertilizerApplication = async (data) => {

    const response = await api.post(
        "/fertilizer-applications",
        data
    );

    return response.data;

};

/*
 * Update
 */
export const updateFertilizerApplication = async (
    id,
    data
) => {

    const response = await api.put(
        `/fertilizer-applications/${id}`,
        data
    );

    return response.data;

};

/*
 * Delete
 */
export const deleteFertilizerApplication = async (id) => {

    const response = await api.delete(
        `/fertilizer-applications/${id}`
    );

    return response.data;

};