import ApiError from "../utils/apiError.js";

import {

    getCropPredictionDataRepository,

    getIrrigationHistoryRepository,

    getFertilizerHistoryRepository,

    getHarvestHistoryRepository

} from "../repositories/smartPrediction.repository.js";

/**
 * Smart Yield Prediction Engine
 */

export const predictYieldService = async (cropId) => {

    const crop = await getCropPredictionDataRepository(cropId);

    if (!crop) {

        throw new ApiError(

            404,

            "Crop not found."

        );

    }

    const irrigations =

        await getIrrigationHistoryRepository(cropId);

    const fertilizers =

        await getFertilizerHistoryRepository(cropId);

    const harvests =

        await getHarvestHistoryRepository(cropId);

    //---------------------------------------------------

    // Base Yield (Quintals per Acre)

    //---------------------------------------------------

    const baseYieldMap = {

        Rice: 60,

        Wheat: 45,

        Maize: 50,

        Cotton: 25,

        Sugarcane: 400,

        Millet: 30

    };

    const yieldPerAcre =

        baseYieldMap[crop.crop_name] || 40;

    let predictedYield =

        yieldPerAcre *

        Number(crop.field_area);

    //---------------------------------------------------

    // Irrigation Score

    //---------------------------------------------------

    let irrigationScore = 0;

    if (irrigations.length === 0) {

        irrigationScore = -8;

    }

    else if (irrigations.length === 1) {

        irrigationScore = 3;

    }

    else if (irrigations.length <= 3) {

        irrigationScore = 8;

    }

    else {

        irrigationScore = 12;

    }

    //---------------------------------------------------

    // Fertilizer Score

    //---------------------------------------------------

    let fertilizerScore = 0;

    fertilizers.forEach((fertilizer) => {

        const type =

            fertilizer.fertilizer_type?.toLowerCase() || "";

        if (type.includes("nitrogen")) {

            fertilizerScore += 3;

        }

        else if (

            type.includes("phosph")

        ) {

            fertilizerScore += 4;

        }

        else if (

            type.includes("potassium")

        ) {

            fertilizerScore += 4;

        }

        else {

            fertilizerScore += 2;

        }

    });

    fertilizerScore = Math.min(

        fertilizerScore,

        15

    );

    //---------------------------------------------------

    // Historical Harvest Score

    //---------------------------------------------------

    let harvestScore = 0;

    let averageYield = 0;

    if (harvests.length > 0) {

        const totalYield =

            harvests.reduce(

                (sum, harvest) =>

                    sum +

                    Number(

                        harvest.yield_quantity || 0

                    ),

                0

            );

        averageYield =

            totalYield /

            harvests.length;

        if (

            averageYield >

            predictedYield

        ) {

            harvestScore = 6;

        }

        else {

            harvestScore = -2;

        }

    }

    //---------------------------------------------------

    // Final Prediction

    //---------------------------------------------------

    predictedYield +=

        irrigationScore +

        fertilizerScore +

        harvestScore;

    predictedYield =

        Number(

            predictedYield.toFixed(2)

        );

    //---------------------------------------------------

    // Confidence Score

    //---------------------------------------------------

    let confidence = 50;

    if (crop.field_area) {

        confidence += 5;

    }

    if (crop.soil_type) {

        confidence += 5;

    }

    if (irrigations.length > 0) {

        confidence += 10;

    }

    if (fertilizers.length > 0) {

        confidence += 15;

    }

    if (harvests.length > 0) {

        confidence += 15;

    }

    confidence = Math.min(

        confidence,

        98

    );

    //---------------------------------------------------

    // Revenue Prediction

    //---------------------------------------------------

    let marketPrice = 2500;

    if (

        harvests.length > 0 &&

        harvests[0].market_price

    ) {

        marketPrice =

            Number(

                harvests[0].market_price

            );

    }

    const expectedRevenue =

        Number(

            (

                predictedYield *

                marketPrice

            ).toFixed(2)

        );

    //---------------------------------------------------

    // AI Recommendations

    //---------------------------------------------------

    const recommendations = [];

    if (irrigations.length < 2) {

        recommendations.push(

            "Increase irrigation frequency."

        );

    }

    else {

        recommendations.push(

            "Current irrigation schedule is adequate."

        );

    }

    if (fertilizers.length === 0) {

        recommendations.push(

            "Apply balanced fertilizer."

        );

    }

    else {

        recommendations.push(

            "Maintain fertilizer schedule."

        );

    }

    if (

        crop.soil_type === "SANDY"

    ) {

        recommendations.push(

            "Sandy soil requires more frequent watering."

        );

    }

    if (

        crop.season === "KHARIF"

    ) {

        recommendations.push(

            "Monitor rainfall before scheduling irrigation."

        );

    }

    if (

        crop.status === "GROWING"

    ) {

        recommendations.push(

            "Monitor crop health every week."

        );

    }

    if (

        predictedYield <

        yieldPerAcre *

        Number(crop.field_area)

    ) {

        recommendations.push(

            "Yield is below expected level. Increase crop monitoring."

        );

    }

    //---------------------------------------------------

    // Final Response

    //---------------------------------------------------

    return {

        crop: {

            crop_id:

                crop.crop_id,

            crop_name:

                crop.crop_name,

            crop_variety:

                crop.crop_variety,

            farm_name:

                crop.farm_name,

            location:

                crop.location,

            season:

                crop.season,

            soil_type:

                crop.soil_type,

            field_area:

                crop.field_area

        },

        analysis: {

            irrigationRecords:

                irrigations.length,

            fertilizerApplications:

                fertilizers.length,

            previousHarvests:

                harvests.length,

            averageHistoricalYield:

                Number(

                    averageYield.toFixed(2)

                )

        },

        prediction: {

            predictedYield,

            confidence,

            expectedRevenue

        },

        recommendations

    };

};