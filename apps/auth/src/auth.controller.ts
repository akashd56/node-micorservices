import type { Request, Response } from "express";
import argon2 from "argon2";
import { HttpStatus } from "@node-ms/common";
import { UserModel } from "./auth.model.js";

const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const hashedPassword = await argon2.hash(password);

  const user = await UserModel.create({
    email,
    password: hashedPassword,
  });

  return res.status(HttpStatus.CREATED).json({
    _id: user._id,
    email: user.email,
  });
};

export { register };
