import express from "express";

import {

    registerUser,
    loginUser,
    getProfile

} from "../controllers/auth.controller.js";

import {

    registerUserValidator,
    loginUserValidator

} from "../validators/auth.validator.js";

import validateRequest
    from "../middleware/validateRequest.js";

import {
    verifyToken
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(

    "/register",

    registerUserValidator,

    validateRequest,

    registerUser

);

router.post(

    "/login",

    loginUserValidator,

    validateRequest,

    loginUser

);

router.get(

    "/profile",

    verifyToken,

    getProfile

);

export default router;