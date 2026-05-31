import {
    createUser,
    findUserByEmail
} from "../models/user.model";
import {
    hashPassword,
    comparePassword
} from "../utils/hash";

import { generateToken } from "../utils/jwt";



export const signup = async (
    name: string,
    email: string,
    password: string
) => {

    const existingUser =
    await findUserByEmail(email);

    if (existingUser) {
        throw new Error(
            "Email already exists"
        );
    }

    const hashedPassword =
        await hashPassword(password);

        await createUser(
            name,
            email,
            hashedPassword
        );

    return {
        message: "User Created"
    };
};

export const login = async (
    email: string,
    password: string
) => {

    const user =
    await findUserByEmail(email);

    if (!user) {
        throw new Error(
            "User not found"
        );
    }

    const validPassword =
        await comparePassword(
            password,
            user.password
        );

    if (!validPassword) {
        throw new Error(
            "Invalid Password"
        );
    }

    return generateToken(user.id);
};

import { sendEmail } from "../services/email.service";
import { Router } from "express";

const router = Router();

router.get("/test-email", async (req, res) => {

    try {

        await sendEmail(
            "hardikmanglani966@gmail.com",
            "Testing Email",
            "<h1>Hello Hardik </h1>"
        );

        res.send("Email Sent");

    } catch (error) {

        console.error(error);

        res.status(500).send("Email Failed");
    }
});