import ApiResponse from "../utils/apiResponse.js";

import {
    registerUserService,
    loginUserService
} from "../services/auth.service.js";

/**
 * Register
 */
export const registerUser = async (req, res, next) => {

    try {

        const user =
            await registerUserService(req.body);

        return res.status(201).json(

            new ApiResponse(

                201,

                user,

                "User registered successfully."

            )

        );

    } catch (error) {

        next(error);

    }

};

/**
 * Login
 */
export const loginUser = async (req, res, next) => {

    try {

        const result =
            await loginUserService(req.body);

        return res.status(200).json(

            new ApiResponse(

                200,

                result,

                "Login successful."

            )

        );

    } catch (error) {

        next(error);

    }

};

/**
 * Profile
 */
export const getProfile = async (req, res, next) => {

    try {

        return res.status(200).json(

            new ApiResponse(

                200,

                req.user,

                "Profile fetched successfully."

            )

        );

    } catch (error) {

        next(error);

    }

};