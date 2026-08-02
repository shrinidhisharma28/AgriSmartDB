import { getPool } from "../config/db.js";

/**
 * Dashboard Summary
 */
export const getDashboardSummaryRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            (SELECT COUNT(*) FROM farm) AS total_farms,
            (SELECT COUNT(*) FROM crop) AS total_crops,
            (SELECT COUNT(*) FROM irrigation) AS total_irrigations,
            (SELECT COUNT(*) FROM fertilizerapplication) AS total_fertilizer_applications,
            (SELECT COUNT(*) FROM harvest) AS total_harvests,
            (SELECT COUNT(*) FROM yieldprediction) AS total_predictions;
    `;

    const { rows } = await pool.query(query);

    return rows[0];
};

/**
 * Crop Status Statistics
 */
export const getCropStatusRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            status,
            COUNT(*) AS count
        FROM crop
        GROUP BY status
        ORDER BY status;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Harvest Statistics
 */
export const getHarvestStatisticsRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            COALESCE(SUM(yield_quantity),0) AS total_yield,
            COALESCE(AVG(yield_quantity),0) AS average_yield,
            COALESCE(MAX(yield_quantity),0) AS highest_yield,
            COALESCE(MIN(yield_quantity),0) AS lowest_yield
        FROM harvest;
    `;

    const { rows } = await pool.query(query);

    return rows[0];
};

/**
 * Irrigation Statistics
 */
export const getIrrigationStatisticsRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            COUNT(*) AS total_irrigations,
            COALESCE(SUM(water_quantity),0) AS total_water_used,
            COALESCE(AVG(water_quantity),0) AS average_water_used
        FROM irrigation;
    `;

    const { rows } = await pool.query(query);

    return rows[0];
};

/**
 * Fertilizer Statistics
 */
export const getFertilizerStatisticsRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            COUNT(*) AS total_applications,
            COALESCE(SUM(quantity),0) AS total_quantity,
            COALESCE(AVG(quantity),0) AS average_quantity
        FROM fertilizerapplication;
    `;

    const { rows } = await pool.query(query);

    return rows[0];
};

/**
 * Prediction Statistics
 */
export const getPredictionStatisticsRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            COALESCE(AVG(confidence_score),0) AS average_confidence,
            COALESCE(MAX(predicted_yield),0) AS highest_prediction,
            COALESCE(MIN(predicted_yield),0) AS lowest_prediction
        FROM yieldprediction;
    `;

    const { rows } = await pool.query(query);

    return rows[0];
};