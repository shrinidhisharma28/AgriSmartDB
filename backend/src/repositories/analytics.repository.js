import { getPool } from "../config/db.js";

/**
 * Monthly Harvest Trend
 */
export const getMonthlyHarvestRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            TO_CHAR(harvest_date, 'YYYY-MM') AS month,
            SUM(yield_quantity) AS total_yield
        FROM harvest
        WHERE harvest_date IS NOT NULL
        GROUP BY month
        ORDER BY month;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Monthly Water Usage
 */
export const getMonthlyWaterRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            TO_CHAR(irrigation_date, 'YYYY-MM') AS month,
            SUM(water_quantity) AS total_water
        FROM irrigation
        WHERE irrigation_date IS NOT NULL
        GROUP BY month
        ORDER BY month;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Top Yielding Farms
 */
export const getTopFarmsRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            f.farm_name,
            COALESCE(SUM(h.yield_quantity),0) AS total_yield
        FROM farm f
        JOIN crop c
            ON f.farm_id = c.farm_id
        JOIN harvest h
            ON c.crop_id = h.crop_id
        GROUP BY f.farm_name
        ORDER BY total_yield DESC
        LIMIT 5;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Most Cultivated Crops
 */
export const getTopCropsRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            cm.crop_name,
            COUNT(c.crop_id) AS total_crops
        FROM cropmaster cm
        JOIN crop c
            ON cm.crop_master_id = c.crop_master_id
        GROUP BY cm.crop_name
        ORDER BY total_crops DESC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Most Used Fertilizers
 */
export const getTopFertilizersRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            fm.fertilizer_name,
            SUM(fa.quantity) AS total_quantity
        FROM fertilizermaster fm
        JOIN fertilizerapplication fa
            ON fm.fertilizer_master_id = fa.fertilizer_master_id
        GROUP BY fm.fertilizer_name
        ORDER BY total_quantity DESC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Farm Performance
 */
export const getFarmPerformanceRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            f.farm_name,
            COUNT(DISTINCT c.crop_id) AS crops,
            COALESCE(SUM(h.yield_quantity),0) AS total_yield,
            COUNT(i.irrigation_id) AS irrigations
        FROM farm f
        LEFT JOIN crop c
            ON f.farm_id = c.farm_id
        LEFT JOIN harvest h
            ON c.crop_id = h.crop_id
        LEFT JOIN irrigation i
            ON c.crop_id = i.crop_id
        GROUP BY f.farm_name
        ORDER BY total_yield DESC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};

/**
 * Prediction Comparison
 */
export const getPredictionComparisonRepository = async () => {
    const pool = getPool();

    const query = `
        SELECT
            cm.crop_name,
            yp.predicted_yield,
            h.yield_quantity AS actual_yield,
            yp.confidence_score
        FROM yieldprediction yp
        JOIN crop c
            ON yp.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        LEFT JOIN harvest h
            ON yp.crop_id = h.crop_id
        ORDER BY yp.prediction_date DESC;
    `;

    const { rows } = await pool.query(query);

    return rows;
};