import type { Request } from "express";
import type{ Response } from "express";
import * as authService from "../services/auth.service";
import { sign } from "node:crypto";

export const signup = async (
    req: Request,
    res: Response
) => {

    const { name, email, password } = req.body;

    const user = await authService.signup(
        name,
        email,
        password
    );

    res.status(201).json(user);
};

export const login = async (
    req: Request,
    res: Response
) => {

    const { email, password } = req.body;

    const token = await authService.login(
        email,
        password
    );

    res.json({
        token
    });


};