import { getPool } from "../config/db.js";
/**
 * Get all irrigation records
 */
export const findAllIrrigations = async () => {
    const pool = getPool();
    const query = `
        SELECT
            i.irrigation_id,
            i.crop_id,
            c.crop_id,
            cm.crop_name,
            cm.crop_variety,
            i.irrigation_date,
            i.irrigation_method,
            i.water_quantity,
            i.remarks,
            i.created_at
        FROM irrigation i
        JOIN crop c
            ON i.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        ORDER BY i.irrigation_date DESC;
    `;

    const { rows } = await pool.query(query);
    return rows;
};

/**
 * Get irrigation by ID
 */
export const findIrrigationById = async (irrigationId) => {
    const pool = getPool();
    const query = `
        SELECT
            i.irrigation_id,
            i.crop_id,
            cm.crop_name,
            cm.crop_variety,
            i.irrigation_date,
            i.irrigation_method,
            i.water_quantity,
            i.remarks,
            i.created_at
        FROM irrigation i
        JOIN crop c
            ON i.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        WHERE i.irrigation_id = $1;
    `;

    const { rows } = await pool.query(query, [irrigationId]);
    return rows[0];
};

/**
 * Create irrigation
 */
export const createIrrigationRepository = async (data) => {
    const pool = getPool();
    const query = `
        INSERT INTO irrigation
        (
            crop_id,
            irrigation_date,
            irrigation_method,
            water_quantity,
            remarks
        )
        VALUES
        (
            $1,$2,$3,$4,$5
        )
        RETURNING *;
    `;

    const values = [
        data.crop_id,
        data.irrigation_date,
        data.irrigation_method,
        data.water_quantity,
        data.remarks
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Update irrigation
 */
export const updateIrrigationRepository = async (irrigationId, data) => {
    const pool = getPool();
    const query = `
        UPDATE irrigation
        SET
            crop_id = $1,
            irrigation_date = $2,
            irrigation_method = $3,
            water_quantity = $4,
            remarks = $5
        WHERE irrigation_id = $6
        RETURNING *;
    `;

    const values = [
        data.crop_id,
        data.irrigation_date,
        data.irrigation_method,
        data.water_quantity,
        data.remarks,
        irrigationId
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Delete irrigation
 */
export const deleteIrrigationRepository = async (irrigationId) => {
    const pool = getPool();
    const query = `
        DELETE FROM irrigation
        WHERE irrigation_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [irrigationId]);
    return rows[0];
};

export const findIrrigationsQueryRepository = async (queryParams) => {

    const pool = getPool();

    let query = `
        SELECT
            i.*,
            cm.crop_name,
            f.farm_name
        FROM irrigation i
        JOIN crop c ON i.crop_id = c.crop_id
        JOIN cropmaster cm ON c.crop_master_id = cm.crop_master_id
        JOIN farm f ON c.farm_id = f.farm_id
        WHERE 1=1
    `;

    const values = [];
    let index = 1;

    if(queryParams.search){
        query += `
            AND (
                cm.crop_name ILIKE $${index}
                OR
                i.irrigation_method ILIKE $${index}
            )
        `;
        values.push(`%${queryParams.search}%`);
        index++;
    }

    if(queryParams.method){
        query += ` AND i.irrigation_method=$${index}`;
        values.push(queryParams.method);
        index++;
    }

    if(queryParams.from){
        query += ` AND irrigation_date >= $${index}`;
        values.push(queryParams.from);
        index++;
    }

    if(queryParams.to){
        query += ` AND irrigation_date <= $${index}`;
        values.push(queryParams.to);
        index++;
    }

    const sortBy = ["irrigation_date","water_quantity","created_at"].includes(queryParams.sortBy)
        ? queryParams.sortBy
        : "created_at";

    const order = queryParams.order === "ASC" ? "ASC" : "DESC";

    query += ` ORDER BY i.${sortBy} ${order}`;

    const page = Number(queryParams.page) || 1;
    const limit = Number(queryParams.limit) || 10;

    query += ` LIMIT $${index} OFFSET $${index+1}`;

    values.push(limit,(page-1)*limit);

    const {rows}=await pool.query(query,values);

    let countQuery = `
    SELECT COUNT(*) AS total
    FROM irrigation i
    JOIN crop c ON i.crop_id = c.crop_id
    JOIN cropmaster cm ON c.crop_master_id = cm.crop_master_id
    JOIN farm f ON c.farm_id = f.farm_id
    WHERE 1 = 1
`;

const countValues = [];
let countIndex = 1;

if (queryParams.search) {

    countQuery += `
        AND (
            cm.crop_name ILIKE $${countIndex}
            OR i.irrigation_method ILIKE $${countIndex}
        )
    `;

    countValues.push(`%${queryParams.search}%`);
    countIndex++;
}

if (queryParams.method) {

    countQuery += `
        AND i.irrigation_method = $${countIndex}
    `;

    countValues.push(queryParams.method);
    countIndex++;
}

if (queryParams.from) {

    countQuery += `
        AND i.irrigation_date >= $${countIndex}
    `;

    countValues.push(queryParams.from);
    countIndex++;
}

if (queryParams.to) {

    countQuery += `
        AND i.irrigation_date <= $${countIndex}
    `;

    countValues.push(queryParams.to);
    countIndex++;
}

const countResult = await pool.query(countQuery, countValues);

const totalRecords = Number(countResult.rows[0].total);

return {

    records: rows,

    pagination: {
        page,
        limit,
        totalRecords,
        totalPages: Math.ceil(totalRecords / limit)
    },

    filters: {
        search: queryParams.search || null,
        method: queryParams.method || null,
        from: queryParams.from || null,
        to: queryParams.to || null
    },

    sorting: {
        sortBy,
        order
    }

};

};