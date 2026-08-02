import { getPool } from "../config/db.js";

/**
 * Fetch complete crop details
 */
export const getCropPredictionDataRepository = async (cropId) => {

    const pool = getPool();

    const query = `

        SELECT

            c.crop_id,
            c.season,
            c.field_area,
            c.status,
            c.sowing_date,
            c.expected_harvest_date,

            f.farm_id,
            f.farm_name,
            f.location,
            f.soil_type,

            cm.crop_master_id,
            cm.crop_name,
            cm.crop_variety,
            cm.description

        FROM crop c

        INNER JOIN farm f

            ON c.farm_id = f.farm_id

        INNER JOIN cropmaster cm

            ON c.crop_master_id = cm.crop_master_id

        WHERE c.crop_id = $1;

    `;

    const { rows } = await pool.query(query, [cropId]);

    return rows[0];

};
/**
 * Fetch irrigation history
 */
export const getIrrigationHistoryRepository = async (cropId)=>{

    const pool=getPool();

    const query=`

        SELECT

            *

        FROM irrigation

        WHERE crop_id=$1

        ORDER BY irrigation_date DESC;

    `;

    const {rows}=await pool.query(query,[cropId]);

    return rows;

};

/**
 * Fetch fertilizer applications
 */
export const getFertilizerHistoryRepository=async(cropId)=>{

    const pool=getPool();

    const query=`

        SELECT

            fa.*,

            fm.fertilizer_name,

            fm.fertilizer_type

        FROM fertilizerapplication fa

        JOIN fertilizermaster fm

            ON fa.fertilizer_master_id=
               fm.fertilizer_master_id

        WHERE fa.crop_id=$1;

    `;

    const {rows}=await pool.query(query,[cropId]);

    return rows;

};

/**
 * Fetch previous harvests
 */
export const getHarvestHistoryRepository=async(cropId)=>{

    const pool=getPool();

    const query=`

        SELECT

            *

        FROM harvest

        WHERE crop_id=$1

        ORDER BY harvest_date DESC;

    `;

    const {rows}=await pool.query(query,[cropId]);

    return rows;

};