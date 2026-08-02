import api from "./api";

/**
 * Generate Smart Yield Prediction
 */
export const predictYield = async (cropId) => {

    const response = await api.post(

        "/smart-prediction/predict",

        {

            crop_id: cropId

        }

    );

    return response.data;

};