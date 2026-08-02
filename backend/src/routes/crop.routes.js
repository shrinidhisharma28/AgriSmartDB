import express from "express";

import {
    getAllCrops,
    getCropById,
    createCrop,
    updateCrop,
    deleteCrop,
    getCropsQuery
} from "../controllers/crop.controller.js";

import {
    cropIdValidator,
    createCropValidator,
    updateCropValidator
} from "../validators/crop.validator.js";

import validateRequest from "../middleware/validateRequest.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/query",getCropsQuery);

router.get("/", getAllCrops);

router.get(
    "/:id",
    cropIdValidator,
    validateRequest,
    getCropById
);

router.post(
    "/",
    verifyToken,
    createCropValidator,
    validateRequest,
    createCrop
);

router.put(
    "/:id",
    verifyToken,
    updateCropValidator,
    validateRequest,
    updateCrop
);

router.delete(
    "/:id",
    verifyToken,
    deleteCrop
);

export default router;