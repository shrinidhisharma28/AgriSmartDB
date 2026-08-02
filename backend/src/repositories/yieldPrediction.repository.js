import { getPool } from "../config/db.js";

/**
 * Get all yield predictions
 */
export const findAllYieldPredictions = async () => {
    const pool = getPool();

    const query = `
        SELECT
            yp.prediction_id,
            yp.crop_id,
            cm.crop_name,
            cm.crop_variety,
            yp.predicted_yield,
            yp.confidence_score,
            yp.prediction_date,
            yp.model_version,
            yp.created_at
        FROM yieldprediction yp
        JOIN crop c
            ON yp.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        ORDER BY yp.prediction_date DESC;
    `;

    const { rows } = await pool.query(query);
    return rows;
};

/**
 * Get yield prediction by ID
 */
export const findYieldPredictionById = async (predictionId) => {
    const pool = getPool();

    const query = `
        SELECT
            yp.prediction_id,
            yp.crop_id,
            cm.crop_name,
            cm.crop_variety,
            yp.predicted_yield,
            yp.confidence_score,
            yp.prediction_date,
            yp.model_version,
            yp.created_at
        FROM yieldprediction yp
        JOIN crop c
            ON yp.crop_id = c.crop_id
        JOIN cropmaster cm
            ON c.crop_master_id = cm.crop_master_id
        WHERE yp.prediction_id = $1;
    `;

    const { rows } = await pool.query(query, [predictionId]);
    return rows[0];
};

/**
 * Create yield prediction
 */
export const createYieldPredictionRepository = async (data) => {
    const pool = getPool();

    const query = `
        INSERT INTO yieldprediction
        (
            crop_id,
            predicted_yield,
            confidence_score,
            model_version
        )
        VALUES
        (
            $1,$2,$3,$4
        )
        RETURNING *;
    `;

    const values = [
        data.crop_id,
        data.predicted_yield,
        data.confidence_score,
        data.model_version
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Update yield prediction
 */
export const updateYieldPredictionRepository = async (
    predictionId,
    data
) => {
    const pool = getPool();

    const query = `
        UPDATE yieldprediction
        SET
            crop_id = $1,
            predicted_yield = $2,
            confidence_score = $3,
            model_version = $4
        WHERE prediction_id = $5
        RETURNING *;
    `;

    const values = [
        data.crop_id,
        data.predicted_yield,
        data.confidence_score,
        data.model_version,
        predictionId
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
};

/**
 * Delete yield prediction
 */
export const deleteYieldPredictionRepository = async (
    predictionId
) => {
    const pool = getPool();

    const query = `
        DELETE FROM yieldprediction
        WHERE prediction_id = $1
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [predictionId]);
    return rows[0];
};

export const findYieldPredictionsQueryRepository = async(queryParams)=>{

    const pool=getPool();

    let query=`
        SELECT
            yp.*,
            cm.crop_name,
            f.farm_name
        FROM yieldprediction yp
        JOIN crop c
            ON yp.crop_id=c.crop_id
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
            AND cm.crop_name ILIKE $${index}
        `;

        values.push(`%${queryParams.search}%`);
        index++;

    }

    if(queryParams.model){

        query+=`
            AND yp.model_version=$${index}
        `;

        values.push(queryParams.model);
        index++;

    }

    if(queryParams.min_confidence){

        query+=`
            AND yp.confidence_score >= $${index}
        `;

        values.push(queryParams.min_confidence);
        index++;

    }

    if(queryParams.max_confidence){

        query+=`
            AND yp.confidence_score <= $${index}
        `;

        values.push(queryParams.max_confidence);
        index++;

    }

    const allowed=[
        "predicted_yield",
        "confidence_score",
        "prediction_date",
        "created_at"
    ];

    const sortBy=allowed.includes(queryParams.sortBy)
        ?queryParams.sortBy
        :"created_at";

    const order=queryParams.order==="ASC"
        ?"ASC"
        :"DESC";

    query+=`
        ORDER BY yp.${sortBy} ${order}
    `;

    const page=Number(queryParams.page)||1;
    const limit=Number(queryParams.limit)||10;

    query+=`
        LIMIT $${index}
        OFFSET $${index+1}
    `;

    values.push(limit,(page-1)*limit);

    const {rows}=await pool.query(query,values);

    return rows;

};