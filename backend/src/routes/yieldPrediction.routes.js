import express from "express";

import {
    getAllYieldPredictions,
    getYieldPredictionById,
    createYieldPrediction,
    updateYieldPrediction,
    deleteYieldPrediction,
    getYieldPredictionsQuery
} from "../controllers/yieldPrediction.controller.js";

import validateRequest from "../middleware/validateRequest.js";
import { verifyToken } from "../middleware/auth.middleware.js";

import {
    yieldPredictionIdValidator,
    createYieldPredictionValidator,
    updateYieldPredictionValidator
} from "../validators/yieldPrediction.validator.js";

const router = express.Router();

router.get("/query", getYieldPredictionsQuery);

router.get("/", getAllYieldPredictions);

router.get(
    "/:id",
    yieldPredictionIdValidator,
    validateRequest,
    getYieldPredictionById
);

router.post(
    "/",
    verifyToken,
    createYieldPredictionValidator,
    validateRequest,
    createYieldPrediction
);

router.put(
    "/:id",
    verifyToken,
    updateYieldPredictionValidator,
    validateRequest,
    updateYieldPrediction
);

router.delete(
    "/:id",
    verifyToken,
    deleteYieldPrediction
);

export default router;