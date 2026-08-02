import pkg from "pg";

const { Pool } = pkg;

let pool = null;

export const connectDB = async () => {
    try {
        pool = new Pool({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            database: process.env.DB_NAME,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        const client = await pool.connect();

        const result = await client.query("SELECT version();");

        console.log("=======================================");
        console.log("✅ Connected to ShaktiDB Successfully");
        console.log(result.rows[0].version);
        console.log("=======================================");

        client.release();
    } catch (error) {
        console.error("❌ Database Connection Failed");
        console.error(error);
        process.exit(1);
    }
};

export const getPool = () => {
    if (!pool) {
        throw new Error("Database has not been initialized.");
    }

    return pool;
};