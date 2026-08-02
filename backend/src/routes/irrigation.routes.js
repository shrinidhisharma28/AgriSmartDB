import express from "express";

import {
    getAllIrrigations,
    getIrrigationById,
    createIrrigation,
    updateIrrigation,
    deleteIrrigation,
    getIrrigationsQuery
} from "../controllers/irrigation.controller.js";

import validateRequest from "../middleware/validateRequest.js";
import { verifyToken } from "../middleware/auth.middleware.js";

import {
    irrigationIdValidator,
    createIrrigationValidator,
    updateIrrigationValidator
} from "../validators/irrigation.validator.js";

const router = express.Router();

router.get("/query",getIrrigationsQuery);

router.get("/", getAllIrrigations);

router.get(
    "/:id",
    irrigationIdValidator,
    validateRequest,
    getIrrigationById
);

router.post(
    "/",
    verifyToken,
    createIrrigationValidator,
    validateRequest,
    createIrrigation
);

router.put(
    "/:id",
    verifyToken,
    updateIrrigationValidator,
    validateRequest,
    updateIrrigation
);

router.delete(
    "/:id",
    verifyToken,
    deleteIrrigation
);

export default router;