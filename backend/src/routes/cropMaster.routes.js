import express from "express";

import {
    getAllCropMasters,
    getCropMasterById
} from "../controllers/cropMaster.controller.js";

const router = express.Router();

/*
 * GET /api/crop-master
 */
router.get(
    "/",
    getAllCropMasters
);

/*
 * GET /api/crop-master/:id
 */
router.get(
    "/:id",
    getCropMasterById
);

export default router;