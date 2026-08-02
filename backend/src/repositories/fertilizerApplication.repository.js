import { getPool } from "../config/db.js";

/**
 * Get all fertilizer application records
 */
export const findAllFertilizerApplications = async () => {
    const pool = getPool();

    const query = `
        SELECT
            fa.application_id,
            fa.crop_id,
            cm.crop_name,
            cm.crop_variety,
            fa.fertilizer_master_id,
            fm.fertilizer_name,
            fm.nitrogen,
            fm.phosphorus,
            fm.potassium,
            fa.quantity,
            fa.application_date,
            fa.remarks,
            fa.created_at
        FROM fertilizerapplication fa
        JOIN crop c
            ON fa.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        JOIN fertilizermaster fm
            ON fa.fertilizer_master_id = fm.fertilizer_master_id
        ORDER BY fa.application_date DESC;
    `;

    const { rows } = await pool.query(query);
    return rows;
};

/**
 * Get fertilizer application by ID
 */
export const findFertilizerApplicationById = async (applicationId) => {
    const pool = getPool();

    const query = `
        SELECT
            fa.application_id,
            fa.crop_id,
            cm.crop_name,
            cm.crop_variety,
            fa.fertilizer_master_id,
            fm.fertilizer_name,
            fm.nitrogen,
            fm.phosphorus,
            fm.potassium,
            fa.quantity,
            fa.application_date,
            fa.remarks,
            fa.created_at
        FROM fertilizerapplication fa
        JOIN crop c
            ON fa.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        JOIN fertilizermaster fm
            ON fa.fertilizer_master_id = fm.fertilizer_master_id
        WHERE fa.application_id = $1;
    `;

    const { rows } = await pool.query(query, [applicationId]);
    return rows[0];
};

/**
 * Create fertilizer application
 */
export const createFertilizerApplicationRepository = async (data) => {
    const pool = getPool();

    const query = `
        INSERT INTO fertilizerapplication
        (
            crop_id,
            fertilizer_master_id,
            quantity,
            application_date,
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
        data.fertilizer_master_id,
        data.quantity,
        data.application_date,
        data.remarks
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Update fertilizer application
 */
export const updateFertilizerApplicationRepository = async (
    applicationId,
    data
) => {
    const pool = getPool();

    const query = `
        UPDATE fertilizerapplication
        SET
            crop_id = $1,
            fertilizer_master_id = $2,
            quantity = $3,
            application_date = $4,
            remarks = $5
        WHERE application_id = $6
        RETURNING *;
    `;

    const values = [
        data.crop_id,
        data.fertilizer_master_id,
        data.quantity,
        data.application_date,
        data.remarks,
        applicationId
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Delete fertilizer application
 */
export const deleteFertilizerApplicationRepository = async (
    applicationId
) => {
    const pool = getPool();

    const query = `
        DELETE FROM fertilizerapplication
        WHERE application_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [applicationId]);
    return rows[0];
};

export const findFertilizerApplicationsQueryRepository = async(queryParams)=>{

    const pool=getPool();

    let query=`
        SELECT
            fa.*,
            fm.fertilizer_name,
            cm.crop_name,
            f.farm_name
        FROM fertilizerapplication fa
        JOIN fertilizermaster fm
            ON fa.fertilizer_master_id=fm.fertilizer_master_id
        JOIN crop c
            ON fa.crop_id=c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id=cm.crop_master_id
        JOIN farm f
            ON c.farm_id=f.farm_id
        WHERE 1=1
    `;

    const values=[];
    let index=1;

    if(queryParams.search){

        query+=`
            AND(
                fm.fertilizer_name ILIKE $${index}
                OR
                cm.crop_name ILIKE $${index}
            )
        `;

        values.push(`%${queryParams.search}%`);
        index++;

    }

    if(queryParams.fertilizer){

        query+=`
            AND fm.fertilizer_name=$${index}
        `;

        values.push(queryParams.fertilizer);
        index++;

    }

    if(queryParams.from){

        query+=`
            AND application_date >= $${index}
        `;

        values.push(queryParams.from);
        index++;

    }

    if(queryParams.to){

        query+=`
            AND application_date <= $${index}
        `;

        values.push(queryParams.to);
        index++;

    }

    const sortBy=["application_date","quantity","created_at"].includes(queryParams.sortBy)
        ?queryParams.sortBy
        :"created_at";

    const order=queryParams.order==="ASC"
        ?"ASC"
        :"DESC";

    query+=`
        ORDER BY fa.${sortBy} ${order}
    `;

    const page=Number(queryParams.page)||1;
    const limit=Number(queryParams.limit)||10;

    query+=`
        LIMIT $${index}
        OFFSET $${index+1}
    `;

    values.push(limit,(page-1)*limit);

    const {rows}=await pool.query(query,values);

    let countQuery = `
    SELECT COUNT(*) AS total
    FROM fertilizerapplication fa
    JOIN fertilizermaster fm
        ON fa.fertilizer_master_id = fm.fertilizer_master_id
    JOIN crop c
        ON fa.crop_id = c.crop_id
    JOIN cropmaster cm
        ON c.crop_master_id = cm.crop_master_id
    JOIN farm f
        ON c.farm_id = f.farm_id
    WHERE 1 = 1
`;

const countValues = [];
let countIndex = 1;

if (queryParams.search) {

    countQuery += `
        AND (
            fm.fertilizer_name ILIKE $${countIndex}
            OR cm.crop_name ILIKE $${countIndex}
        )
    `;

    countValues.push(`%${queryParams.search}%`);
    countIndex++;
}

if (queryParams.fertilizer) {

    countQuery += `
        AND fm.fertilizer_name = $${countIndex}
    `;

    countValues.push(queryParams.fertilizer);
    countIndex++;
}

if (queryParams.from) {

    countQuery += `
        AND fa.application_date >= $${countIndex}
    `;

    countValues.push(queryParams.from);
    countIndex++;
}

if (queryParams.to) {

    countQuery += `
        AND fa.application_date <= $${countIndex}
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
        fertilizer: queryParams.fertilizer || null,
        from: queryParams.from || null,
        to: queryParams.to || null
    },

    sorting: {
        sortBy,
        order
    }

};

};