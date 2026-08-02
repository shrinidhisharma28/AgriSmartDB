import api from "./api";

/*
 * Register
 */

export const registerUser = async (data) => {

    const response = await api.post(

        "/auth/register",

        data

    );

    return response.data;

};

/*
 * Login
 */

export const loginUser = async (loginData) => {

    const response = await api.post(

        "/auth/login",

        loginData

    );

    return response.data;

};

/*
 * Profile
 */

export const getProfile = async () => {

    const response = await api.get(

        "/auth/profile"

    );

    return response.data;

};

