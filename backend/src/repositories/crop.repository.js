import { getPool } from "../config/db.js";

/**
 * Get all crops
 */
export const findAllCrops = async () => {
    const pool = getPool();

    const query = `
        SELECT
            c.crop_id,
            c.farm_id,
            f.farm_name,
            c.crop_master_id,
            cm.crop_name,
            cm.crop_variety,
            c.season,
            c.field_area,
            c.sowing_date,
            c.expected_harvest_date,
            c.status,
            c.notes,
            c.created_at,
            c.updated_at
        FROM crop c
        INNER JOIN farm f
            ON c.farm_id = f.farm_id
        INNER JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        ORDER BY c.created_at DESC;
    `;

    const result = await pool.query(query);

    return result.rows;
};

/**
 * Get crop by ID
 */
export const findCropById = async (cropId) => {
    const pool = getPool();

    const query = `
        SELECT
            c.crop_id,
            c.farm_id,
            f.farm_name,
            c.crop_master_id,
            cm.crop_name,
            cm.crop_variety,
            c.season,
            c.field_area,
            c.sowing_date,
            c.expected_harvest_date,
            c.status,
            c.notes,
            c.created_at,
            c.updated_at
        FROM crop c
        INNER JOIN farm f
            ON c.farm_id = f.farm_id
        INNER JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        WHERE c.crop_id = $1;
    `;

    const result = await pool.query(query, [cropId]);

    return result.rows[0];
};

/**
 * Create crop
 */
export const createCropRepository = async (cropData) => {
    const pool = getPool();

    const query = `
        INSERT INTO crop
        (
            farm_id,
            crop_master_id,
            season,
            field_area,
            sowing_date,
            expected_harvest_date,
            status,
            notes
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *;
    `;

    const values = [
        cropData.farm_id,
        cropData.crop_master_id,
        cropData.season,
        cropData.field_area,
        cropData.sowing_date,
        cropData.expected_harvest_date,
        cropData.status,
        cropData.notes
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};

/**
 * Update crop
 */
export const updateCropRepository = async (cropId, cropData) => {
    const pool = getPool();

    const fields = [];
    const values = [];

    let index = 1;

    for (const [key, value] of Object.entries(cropData)) {
        fields.push(`${key} = $${index}`);
        values.push(value);
        index++;
    }

    if (fields.length === 0) {
        return null;
    }

    values.push(cropId);

    const query = `
        UPDATE crop
        SET
            ${fields.join(", ")}
        WHERE crop_id = $${index}
        RETURNING *;
    `;

    const result = await pool.query(query, values);

    return result.rows[0];
};

/**
 * Delete crop
 */
export const deleteCropRepository = async (cropId) => {
    const pool = getPool();

    const query = `
        DELETE FROM crop
        WHERE crop_id = $1
        RETURNING *;
    `;

    const result = await pool.query(query, [cropId]);

    return result.rows[0];
};

export const findCropsQueryRepository = async (queryParams) => {

    const pool = getPool();

    let query = `
        SELECT
            c.*,
            f.farm_name,
            cm.crop_name,
            cm.crop_variety
        FROM crop c
        JOIN farm f
            ON c.farm_id=f.farm_id
        JOIN cropmaster cm
            ON c.crop_master_id=cm.crop_master_id
        WHERE 1=1
    `;

    const values=[];
    let index=1;

    if(queryParams.search){

        query+=`
            AND(
                cm.crop_name ILIKE $${index}
                OR
                cm.crop_variety ILIKE $${index}
                OR
                c.notes ILIKE $${index}
            )
        `;

        values.push(`%${queryParams.search}%`);
        index++;
    }

    if(queryParams.status){

        query+=`
            AND c.status=$${index}
        `;

        values.push(queryParams.status);
        index++;
    }

    if(queryParams.season){

        query+=`
            AND c.season=$${index}
        `;

        values.push(queryParams.season);
        index++;
    }

    if(queryParams.farm_id){

        query+=`
            AND c.farm_id=$${index}
        `;

        values.push(queryParams.farm_id);
        index++;
    }

    const allowed=[
        "field_area",
        "sowing_date",
        "expected_harvest_date",
        "created_at"
    ];

    const sortBy=
        allowed.includes(queryParams.sortBy)
        ?queryParams.sortBy
        :"created_at";

    const order=
        queryParams.order==="ASC"
        ?"ASC"
        :"DESC";

    query+=`
        ORDER BY c.${sortBy} ${order}
    `;

    const page=Number(queryParams.page)||1;
    const limit=Number(queryParams.limit)||10;

    query+=`
        LIMIT $${index}
        OFFSET $${index+1}
    `;

    values.push(limit);
    values.push((page-1)*limit);

    const { rows } = await pool.query(query, values);

/*
 * TOTAL RECORDS
 */

let countQuery = `
    SELECT COUNT(*) AS total
    FROM crop c
    JOIN farm f
        ON c.farm_id = f.farm_id
    JOIN cropmaster cm
        ON c.crop_master_id = cm.crop_master_id
    WHERE 1 = 1
`;

const countValues = [];
let countIndex = 1;

if (queryParams.search) {
    countQuery += `
        AND (
            cm.crop_name ILIKE $${countIndex}
            OR cm.crop_variety ILIKE $${countIndex}
            OR c.notes ILIKE $${countIndex}
        )
    `;
    countValues.push(`%${queryParams.search}%`);
    countIndex++;
}

if (queryParams.status) {
    countQuery += ` AND c.status = $${countIndex}`;
    countValues.push(queryParams.status);
    countIndex++;
}

if (queryParams.season) {
    countQuery += ` AND c.season = $${countIndex}`;
    countValues.push(queryParams.season);
    countIndex++;
}

if (queryParams.farm_id) {
    countQuery += ` AND c.farm_id = $${countIndex}`;
    countValues.push(queryParams.farm_id);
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
        status: queryParams.status || null,
        season: queryParams.season || null,
        farm_id: queryParams.farm_id || null
    },

    sorting: {
        sortBy,
        order
    }
};

};