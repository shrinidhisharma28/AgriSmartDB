import express from "express";

import {
    getMonthlyHarvest,
    getMonthlyWater,
    getTopFarms,
    getTopCrops,
    getTopFertilizers,
    getFarmPerformance,
    getPredictionComparison
} from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/monthly-harvest", getMonthlyHarvest);

router.get("/monthly-water", getMonthlyWater);

router.get("/top-farms", getTopFarms);

router.get("/top-crops", getTopCrops);

router.get("/top-fertilizers", getTopFertilizers);

router.get("/farm-performance", getFarmPerformance);

router.get("/prediction-comparison", getPredictionComparison);

export default router;