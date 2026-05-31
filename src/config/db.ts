import { Pool } from "pg";

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASS
});

console.log({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    passwordExists: !!process.env.DB_PASS
  });

pool.connect()
    .then(() => {
        console.log(
            "PostgreSQL Connected"
        );
    })
    .catch((error) => {
        console.error(
            "Database Connection Failed"
        );

        console.error(error);
    });
export default pool;