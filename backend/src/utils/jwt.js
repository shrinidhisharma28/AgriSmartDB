import jwt from "jsonwebtoken";

export const generateToken = (user) => {

    return jwt.sign(

        {
            userId: user.user_id,
            email: user.email,
            role: user.role
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "7d"
        }

    );

};

export const verifyJwtToken = (token) => {

    return jwt.verify(
        token,
        process.env.JWT_SECRET
    );

};