import express from "express";

import {
    getAllFertilizerApplications,
    getFertilizerApplicationById,
    createFertilizerApplication,
    updateFertilizerApplication,
    deleteFertilizerApplication,
    getFertilizerApplicationsQuery
} from "../controllers/fertilizerApplication.controller.js";

import validateRequest from "../middleware/validateRequest.js";
import { verifyToken } from "../middleware/auth.middleware.js";

import {
    fertilizerApplicationIdValidator,
    createFertilizerApplicationValidator,
    updateFertilizerApplicationValidator
} from "../validators/fertilizerApplication.validator.js";

const router = express.Router();

router.get("/query",getFertilizerApplicationsQuery);

router.get("/", getAllFertilizerApplications);

router.get(
    "/:id",
    fertilizerApplicationIdValidator,
    validateRequest,
    getFertilizerApplicationById
);

router.post(
    "/",
    verifyToken,
    createFertilizerApplicationValidator,
    validateRequest,
    createFertilizerApplication
);

router.put(
    "/:id",
    verifyToken,
    updateFertilizerApplicationValidator,
    validateRequest,
    updateFertilizerApplication
);

router.delete(
    "/:id",
    verifyToken,
    deleteFertilizerApplication
);

export default router;