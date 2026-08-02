import { getPool } from "../config/db.js";

export const findAllFarms = async () => {
    const pool = getPool();

    const query = `
        SELECT
            farm_id,
            farm_name,
            owner_name,
            contact_number,
            email,
            location,
            total_area,
            soil_type,
            created_at,
            updated_at
        FROM farm
        ORDER BY created_at DESC;
    `;

    const result = await pool.query(query);

    return result.rows;
};


export const findFarmById = async (farmId) => {
    const pool = getPool();

    const query = `
        SELECT
            farm_id,
            farm_name,
            owner_name,
            contact_number,
            email,
            location,
            total_area,
            soil_type,
            created_at,
            updated_at
        FROM farm
        WHERE farm_id = $1;
    `;

    const result = await pool.query(query, [farmId]);

    return result.rows[0];
};

export const createFarmRepository = async (farmData) => {
    const pool = getPool();

    const query = `
        INSERT INTO farm
        (
            farm_name,
            owner_name,
            contact_number,
            email,
            location,
            total_area,
            soil_type
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *;
    `;

    const values = [
        farmData.farm_name,
        farmData.owner_name,
        farmData.contact_number,
        farmData.email,
        farmData.location,
        farmData.total_area,
        farmData.soil_type
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};

export const updateFarmRepository = async (farmId, farmData) => {
    const pool = getPool();

    const fields = [];
    const values = [];
    let index = 1;

    for (const [key, value] of Object.entries(farmData)) {
        fields.push(`${key} = $${index}`);
        values.push(value);
        index++;
    }

    if (fields.length === 0) {
        return null;
    }

    values.push(farmId);

    const query = `
        UPDATE farm
        SET
            ${fields.join(", ")}
        WHERE farm_id = $${index}
        RETURNING *;
    `;

    const result = await pool.query(query, values);

    return result.rows[0];
};

export const deleteFarmRepository = async (farmId) => {
    const pool = getPool();

    const query = `
        DELETE FROM farm
        WHERE farm_id = $1
        RETURNING *;
    `;

    const result = await pool.query(query, [farmId]);

    return result.rows[0];
};

export const findFarmsQueryRepository = async (queryParams) => {
    const pool = getPool();

    let query = `
        SELECT
            *
        FROM farm
        WHERE 1 = 1
    `;

    const values = [];
    let index = 1;

    /*
     * SEARCH
     */

    if (queryParams.search) {
        query += `
            AND (
                farm_name ILIKE $${index}
                OR owner_name ILIKE $${index}
                OR location ILIKE $${index}
            )
        `;

        values.push(`%${queryParams.search}%`);
        index++;
    }

    /*
     * SOIL FILTER
     */

    if (queryParams.soil_type) {
        query += `
            AND soil_type = $${index}
        `;

        values.push(queryParams.soil_type);
        index++;
    }

    /*
     * AREA FILTER
     */

    if (queryParams.min_area) {
        query += `
            AND total_area >= $${index}
        `;

        values.push(queryParams.min_area);
        index++;
    }

    if (queryParams.max_area) {
        query += `
            AND total_area <= $${index}
        `;

        values.push(queryParams.max_area);
        index++;
    }

    /*
     * SORTING
     */

    const allowedColumns = [
        "farm_name",
        "owner_name",
        "total_area",
        "created_at"
    ];

    const sortBy = allowedColumns.includes(queryParams.sortBy)
        ? queryParams.sortBy
        : "created_at";

    const order =
        queryParams.order &&
        queryParams.order.toUpperCase() === "ASC"
            ? "ASC"
            : "DESC";

    query += `
        ORDER BY ${sortBy} ${order}
    `;

    /*
     * PAGINATION
     */

    const page = Number(queryParams.page) || 1;
    const limit = Number(queryParams.limit) || 10;

    const offset = (page - 1) * limit;

    query += `
        LIMIT $${index}
        OFFSET $${index + 1}
    `;

    values.push(limit);
    values.push(offset);

    const { rows } = await pool.query(query, values);

    /*
     * TOTAL RECORDS
     */

    let countQuery = `
        SELECT COUNT(*) AS total
        FROM farm
        WHERE 1 = 1
    `;

    const countValues = [];
    let countIndex = 1;

    if (queryParams.search) {
        countQuery += `
            AND (
                farm_name ILIKE $${countIndex}
                OR owner_name ILIKE $${countIndex}
                OR location ILIKE $${countIndex}
            )
        `;

        countValues.push(`%${queryParams.search}%`);
        countIndex++;
    }

    if (queryParams.soil_type) {
        countQuery += `
            AND soil_type = $${countIndex}
        `;

        countValues.push(queryParams.soil_type);
        countIndex++;
    }

    if (queryParams.min_area) {
        countQuery += `
            AND total_area >= $${countIndex}
        `;

        countValues.push(queryParams.min_area);
        countIndex++;
    }

    if (queryParams.max_area) {
        countQuery += `
            AND total_area <= $${countIndex}
        `;

        countValues.push(queryParams.max_area);
        countIndex++;
    }

    const countResult = await pool.query(countQuery, countValues);

    return {
        farms: rows,
        pagination: {
            page,
            limit,
            totalRecords: Number(countResult.rows[0].total),
            totalPages: Math.ceil(
                Number(countResult.rows[0].total) / limit
            )
        },
        filters: {
            search: queryParams.search || null,
            soil_type: queryParams.soil_type || null,
            min_area: queryParams.min_area || null,
            max_area: queryParams.max_area || null
        },
        sorting: {
            sortBy,
            order
        }
    };
};