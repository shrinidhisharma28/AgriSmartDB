import bcrypt from "bcrypt";

import ApiError from "../utils/apiError.js";

import {
    findUserByEmailRepository,
    createUserRepository
} from "../repositories/auth.repository.js";

import { generateToken } from "../utils/jwt.js";

/**
 * Register User
 */
export const registerUserService = async (userData) => {

    const existingUser = await findUserByEmailRepository(userData.email);

    if (existingUser) {
        throw new ApiError(
            409,
            "User already exists with this email."
        );
    }

    const hashedPassword = await bcrypt.hash(
        userData.password,
        10
    );

    const user = await createUserRepository({

        ...userData,

        password: hashedPassword

    });

    return user;

};

/**
 * Login User
 */
export const loginUserService = async (loginData) => {

    const user = await findUserByEmailRepository(loginData.email);

    if (!user) {
        throw new ApiError(
            401,
            "Invalid email or password."
        );
    }

    const isPasswordCorrect = await bcrypt.compare(

        loginData.password,

        user.password

    );

    if (!isPasswordCorrect) {
        throw new ApiError(
            401,
            "Invalid email or password."
        );
    }

    const token = generateToken(user);

    return {

        token,

        user: {

            user_id: user.user_id,
            name: user.name,
            email: user.email,
            role: user.role

        }

    };

};