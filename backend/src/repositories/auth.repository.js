import { getPool } from "../config/db.js";

export const findUserByEmailRepository = async (email) => {

    const pool = getPool();

    const query = `
        SELECT *
        FROM users
        WHERE email = $1;
    `;

    const { rows } = await pool.query(query, [email]);

    return rows[0];

};

export const createUserRepository = async (userData) => {

    const pool = getPool();

    const query = `
        INSERT INTO users
        (
            name,
            email,
            password,
            role
        )
        VALUES
        ($1,$2,$3,$4)
        RETURNING
        user_id,
        name,
        email,
        role,
        created_at;
    `;

    const values = [

        userData.name,
        userData.email,
        userData.password,
        userData.role || "FARMER"

    ];

    const { rows } = await pool.query(query, values);

    return rows[0];

};