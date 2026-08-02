import { getPool } from "../config/db.js";

/**
 * Get all harvest records
 */
export const findAllHarvests = async () => {
    const pool = getPool();

    const query = `
        SELECT
            h.harvest_id,
            h.crop_id,
            cm.crop_name,
            cm.crop_variety,
            h.harvest_date,
            h.yield_quantity,
            h.market_price,
            h.remarks,
            h.created_at
        FROM harvest h
        JOIN crop c
            ON h.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        ORDER BY h.harvest_date DESC;
    `;

    const { rows } = await pool.query(query);
    return rows;
};

/**
 * Get harvest by ID
 */
export const findHarvestById = async (harvestId) => {
    const pool = getPool();

    const query = `
        SELECT
            h.harvest_id,
            h.crop_id,
            cm.crop_name,
            cm.crop_variety,
            h.harvest_date,
            h.yield_quantity,
            h.market_price,
            h.remarks,
            h.created_at
        FROM harvest h
        JOIN crop c
            ON h.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        WHERE h.harvest_id = $1;
    `;

    const { rows } = await pool.query(query, [harvestId]);
    return rows[0];
};

/**
 * Create harvest
 */
export const createHarvestRepository = async (data) => {
    const pool = getPool();

    const query = `
        INSERT INTO harvest
        (
            crop_id,
            harvest_date,
            yield_quantity,
            market_price,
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
        data.harvest_date,
        data.yield_quantity,
        data.market_price,
        data.remarks
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Update harvest
 */
export const updateHarvestRepository = async (harvestId, data) => {
    const pool = getPool();

    const query = `
        UPDATE harvest
        SET
            crop_id = $1,
            harvest_date = $2,
            yield_quantity = $3,
            market_price = $4,
            remarks = $5
        WHERE harvest_id = $6
        RETURNING *;
    `;

    const values = [
        data.crop_id,
        data.harvest_date,
        data.yield_quantity,
        data.market_price,
        data.remarks,
        harvestId
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Delete harvest
 */
export const deleteHarvestRepository = async (harvestId) => {
    const pool = getPool();

    const query = `
        DELETE FROM harvest
        WHERE harvest_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [harvestId]);
    return rows[0];
};

export const findHarvestsQueryRepository = async (queryParams) => {

    const pool = getPool();

    let query = `
        SELECT
            h.*,
            cm.crop_name,
            f.farm_name
        FROM harvest h
        JOIN crop c
            ON h.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        JOIN farm f
            ON c.farm_id = f.farm_id
        WHERE 1=1
    `;

    const values = [];
    let index = 1;

    if(queryParams.search){

        query += `
            AND cm.crop_name ILIKE $${index}
        `;

        values.push(`%${queryParams.search}%`);
        index++;

    }

    if(queryParams.from){

        query += `
            AND h.harvest_date >= $${index}
        `;

        values.push(queryParams.from);
        index++;

    }

    if(queryParams.to){

        query += `
            AND h.harvest_date <= $${index}
        `;

        values.push(queryParams.to);
        index++;

    }

    if(queryParams.min_yield){

        query += `
            AND h.yield_quantity >= $${index}
        `;

        values.push(queryParams.min_yield);
        index++;

    }

    if(queryParams.max_yield){

        query += `
            AND h.yield_quantity <= $${index}
        `;

        values.push(queryParams.max_yield);
        index++;

    }

    const allowed = [
        "yield_quantity",
        "market_price",
        "harvest_date",
        "created_at"
    ];

    const sortBy = allowed.includes(queryParams.sortBy)
        ? queryParams.sortBy
        : "created_at";

    const order = queryParams.order === "ASC"
        ? "ASC"
        : "DESC";

    query += `
        ORDER BY h.${sortBy} ${order}
    `;

    const page = Number(queryParams.page) || 1;
    const limit = Number(queryParams.limit) || 10;

    query += `
        LIMIT $${index}
        OFFSET $${index+1}
    `;

    values.push(limit,(page-1)*limit);

    const { rows } = await pool.query(query, values);

    return rows;

};