import ApiError from "../utils/apiError.js";

import { verifyJwtToken } from "../utils/jwt.js";

export const verifyToken = (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization;

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {

            throw new ApiError(

                401,

                "Access denied. Token missing."

            );

        }

        const token =
            authHeader.split(" ")[1];

        req.user =
            verifyJwtToken(token);

        next();

    } catch (error) {

        next(

            new ApiError(

                401,

                "Invalid or expired token."

            )

        );

    }

};