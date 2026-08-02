import { getPool } from "../config/db.js";

/*
 * Get all crop masters
 */
export const getAllCropMastersRepository = async () => {

    const pool = getPool();

    const query = `
        SELECT
            crop_master_id,
            crop_name,
            crop_variety
        FROM cropmaster
        ORDER BY crop_name;
    `;

    const { rows } = await pool.query(query);

    return rows;

};

/*
 * Get crop master by ID
 */
export const getCropMasterByIdRepository = async (cropMasterId) => {

    const pool = getPool();

    const query = `
        SELECT
            crop_master_id,
            crop_name,
            crop_variety
        FROM cropmaster
        WHERE crop_master_id = $1;
    `;

    const { rows } = await pool.query(query, [cropMasterId]);

    return rows[0];

};