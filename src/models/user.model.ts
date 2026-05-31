import pool from "../config/db";

export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}

export const createUser = async (
    name: string,
    email: string,
    password: string
): Promise<User> => {

    const query = `
        INSERT INTO users
        (name, email, password)

        VALUES
        ($1, $2, $3)

        RETURNING *
    `;

    const result = await pool.query(
        query,
        [name, email, password]
    );

    return result.rows[0];
};

export const findUserByEmail = async (
    email: string
): Promise<User | null> => {

    const result = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    return result.rows[0] || null;
};

export const findUserById = async (
    id: number
): Promise<User | null> => {

    const result = await pool.query(
        `
        SELECT *
        FROM users
        WHERE id = $1
        `,
        [id]
    );

    return result.rows[0] || null;
};