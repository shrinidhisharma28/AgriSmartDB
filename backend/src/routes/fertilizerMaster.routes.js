import express from "express";

import {
    getAllFertilizerMasters,
    getFertilizerMasterById,
    createFertilizerMaster,
    updateFertilizerMaster,
    deleteFertilizerMaster
} from "../controllers/fertilizerMaster.controller.js";

import {
    fertilizerMasterIdValidator,
    createFertilizerMasterValidator,
    updateFertilizerMasterValidator
} from "../validators/fertilizerMaster.validator.js";

import validate from "../middleware/validateRequest.js";

const router = express.Router();

/*
 * Get all fertilizer masters
 */
router.get(
    "/",
    getAllFertilizerMasters
);

/*
 * Get fertilizer master by ID
 */
router.get(
    "/:id",
    fertilizerMasterIdValidator,
    validate,
    getFertilizerMasterById
);

/*
 * Create fertilizer master
 */
router.post(
    "/",
    createFertilizerMasterValidator,
    validate,
    createFertilizerMaster
);

/*
 * Update fertilizer master
 */
router.put(
    "/:id",
    updateFertilizerMasterValidator,
    validate,
    updateFertilizerMaster
);

/*
 * Delete fertilizer master
 */
router.delete(
    "/:id",
    fertilizerMasterIdValidator,
    validate,
    deleteFertilizerMaster
);

export default router;