import { getPool } from "../config/db.js";

/**
 * Get all fertilizer masters
 */
export const getAllFertilizerMastersRepository = async () => {

    const pool = getPool();

    const query = `
        SELECT
            fertilizer_master_id,
            fertilizer_name,
            manufacturer,
            nitrogen,
            phosphorus,
            potassium,
            fertilizer_type
        FROM fertilizermaster
        ORDER BY fertilizer_name ASC;
    `;

    const { rows } = await pool.query(query);

    return rows;

};

/**
 * Get fertilizer master by ID
 */
export const getFertilizerMasterByIdRepository = async (id) => {

    const pool = getPool();

    const query = `
        SELECT
            fertilizer_master_id,
            fertilizer_name,
            manufacturer,
            nitrogen,
            phosphorus,
            potassium,
            fertilizer_type
        FROM fertilizermaster
        WHERE fertilizer_master_id = $1;
    `;

    const { rows } = await pool.query(query, [id]);

    return rows[0];

};

/**
 * Create fertilizer master
 */
export const createFertilizerMasterRepository = async (data) => {

    const pool = getPool();

    const query = `
        INSERT INTO fertilizermaster
        (
            fertilizer_name,
            manufacturer,
            nitrogen,
            phosphorus,
            potassium,
            fertilizer_type
        )
        VALUES
        (
            $1,
            $2,
            $3,
            $4,
            $5,
            $6
        )
        RETURNING *;
    `;

    const values = [

        data.fertilizer_name,

        data.manufacturer,

        data.nitrogen,

        data.phosphorus,

        data.potassium,

        data.fertilizer_type

    ];

    const { rows } = await pool.query(query, values);

    return rows[0];

};

/**
 * Update fertilizer master
 */
export const updateFertilizerMasterRepository = async (id, data) => {

    const pool = getPool();

    const query = `
        UPDATE fertilizermaster
        SET
            fertilizer_name = $1,
            manufacturer = $2,
            nitrogen = $3,
            phosphorus = $4,
            potassium = $5,
            fertilizer_type = $6
        WHERE fertilizer_master_id = $7
        RETURNING *;
    `;

    const values = [

        data.fertilizer_name,

        data.manufacturer,

        data.nitrogen,

        data.phosphorus,

        data.potassium,

        data.fertilizer_type,

        id

    ];

    const { rows } = await pool.query(query, values);

    return rows[0];

};

/**
 * Delete fertilizer master
 */
export const deleteFertilizerMasterRepository = async (id) => {

    const pool = getPool();

    const query = `
        DELETE FROM fertilizermaster
        WHERE fertilizer_master_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [id]);

    return rows[0];

};