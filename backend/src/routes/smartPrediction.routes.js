import express from "express";

import {

    predictYield

} from "../controllers/smartPrediction.controller.js";

import {

    predictYieldValidator

} from "../validators/smartPrediction.validator.js";

import validateRequest from "../middleware/validateRequest.js";


const router = express.Router();

/**
 * POST
 * /api/smart-prediction/predict
 */

router.post(

    "/predict",

    predictYieldValidator,

    validateRequest,

    predictYield

);

export default router;