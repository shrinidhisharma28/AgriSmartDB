import {
    findAllYieldPredictions,
    findYieldPredictionById,
    createYieldPredictionRepository,
    updateYieldPredictionRepository,
    deleteYieldPredictionRepository,
    findYieldPredictionsQueryRepository
} from "../repositories/yieldPrediction.repository.js";

/**
 * Get all yield predictions
 */
export const getAllYieldPredictionsService = async () => {
    return await findAllYieldPredictions();
};

/**
 * Get yield prediction by ID
 */
export const getYieldPredictionByIdService = async (
    predictionId
) => {
    return await findYieldPredictionById(predictionId);
};

/**
 * Create yield prediction
 */
export const createYieldPredictionService = async (
    data
) => {
    return await createYieldPredictionRepository(data);
};

/**
 * Update yield prediction
 */
export const updateYieldPredictionService = async (
    predictionId,
    data
) => {
    return await updateYieldPredictionRepository(
        predictionId,
        data
    );
};

/**
 * Delete yield prediction
 */
export const deleteYieldPredictionService = async (
    predictionId
) => {
    return await deleteYieldPredictionRepository(
        predictionId
    );
};

export const getYieldPredictionsQueryService = async(queryParams)=>{

    return await findYieldPredictionsQueryRepository(queryParams);

};