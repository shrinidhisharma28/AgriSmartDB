import api from "./api";

/*
 * Get all predictions
 */
export const getAllYieldPredictions = async () => {

    const response = await api.get("/yield-predictions");

    return response.data;

};

/*
 * Query predictions
 */
export const queryYieldPredictions = async (params) => {

    const response = await api.get(

        "/yield-predictions/query",

        { params }

    );

    return response.data;

};

/*
 * Get prediction by ID
 */
export const getYieldPredictionById = async (id) => {

    const response = await api.get(

        `/yield-predictions/${id}`

    );

    return response.data;

};

/*
 * Create prediction
 */
export const createYieldPrediction = async (data) => {

    const response = await api.post(

        "/yield-predictions",

        data

    );

    return response.data;

};

/*
 * Update prediction
 */
export const updateYieldPrediction = async (id, data) => {

    const response = await api.put(

        `/yield-predictions/${id}`,

        data

    );

    return response.data;

};

/*
 * Delete prediction
 */
export const deleteYieldPrediction = async (id) => {

    const response = await api.delete(

        `/yield-predictions/${id}`

    );

    return response.data;

};