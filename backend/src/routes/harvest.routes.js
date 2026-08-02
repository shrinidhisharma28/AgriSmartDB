import express from "express";

import {
    getAllHarvests,
    getHarvestById,
    createHarvest,
    updateHarvest,
    deleteHarvest,
    getHarvestsQuery
} from "../controllers/harvest.controller.js";

import validateRequest from "../middleware/validateRequest.js";
import { verifyToken } from "../middleware/auth.middleware.js";

import {
    harvestIdValidator,
    createHarvestValidator,
    updateHarvestValidator
} from "../validators/harvest.validator.js";

const router = express.Router();

router.get("/query", getHarvestsQuery);

router.get("/", getAllHarvests);

router.get(
    "/:id",
    harvestIdValidator,
    validateRequest,
    getHarvestById
);

router.post(
    "/",
    verifyToken,
    createHarvestValidator,
    validateRequest,
    createHarvest
);

router.put(
    "/:id",
    verifyToken,
    updateHarvestValidator,
    validateRequest,
    updateHarvest
);

router.delete(
    "/:id",
    verifyToken,
    deleteHarvest
);

export default router;