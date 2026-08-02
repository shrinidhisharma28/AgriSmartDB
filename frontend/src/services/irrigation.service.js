import api from "./api";

/*
 * Get all irrigations
 */
export const getAllIrrigations = async () => {

    const response = await api.get("/irrigations");

    return response.data;

};

/*
 * Query irrigations
 */
export const queryIrrigations = async (params) => {

    const response = await api.get(
        "/irrigations/query",
        {
            params
        }
    );

    return response.data;

};

/*
 * Get irrigation by id
 */
export const getIrrigationById = async (irrigationId) => {

    const response = await api.get(
        `/irrigations/${irrigationId}`
    );

    return response.data;

};

/*
 * Create irrigation
 */
export const createIrrigation = async (data) => {

    const response = await api.post(
        "/irrigations",
        data
    );

    return response.data;

};

/*
 * Update irrigation
 */
export const updateIrrigation = async (
    irrigationId,
    data
) => {

    const response = await api.put(
        `/irrigations/${irrigationId}`,
        data
    );

    return response.data;

};

/*
 * Delete irrigation
 */
export const deleteIrrigation = async (irrigationId) => {

    const response = await api.delete(
        `/irrigations/${irrigationId}`
    );

    return response.data;

};