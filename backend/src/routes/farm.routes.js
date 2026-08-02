import express from "express";

import {
    getAllFarms,
    getFarmById,
    createFarm,
    updateFarm,
    deleteFarm,
    getFarmsQuery
} from "../controllers/farm.controller.js";

import { verifyToken } from "../middleware/auth.middleware.js";

import validateRequest from "../middleware/validateRequest.js";

import {
    createFarmValidator,
    updateFarmValidator
} from "../validators/farm.validator.js";

const router = express.Router();

router.get("/", getAllFarms);

router.get("/query", getFarmsQuery);

router.get("/:id", getFarmById);

router.post(
    "/",
    verifyToken,
    createFarmValidator,
    validateRequest,
    createFarm
);

router.put(
    "/:id",
    verifyToken,
    updateFarmValidator,
    validateRequest,
    updateFarm
);

router.delete(
    "/:id",
    verifyToken,
    deleteFarm
);

export default router;