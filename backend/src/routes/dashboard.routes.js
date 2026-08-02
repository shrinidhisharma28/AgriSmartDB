import express from "express";

import {
    getDashboardSummary,
    getCropStatus,
    getHarvestStatistics,
    getIrrigationStatistics,
    getFertilizerStatistics,
    getPredictionStatistics
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get("/summary", getDashboardSummary);

router.get("/crop-status", getCropStatus);

router.get("/harvest-stats", getHarvestStatistics);

router.get("/irrigation-stats", getIrrigationStatistics);

router.get("/fertilizer-stats", getFertilizerStatistics);

router.get("/prediction-stats", getPredictionStatistics);

export default router;