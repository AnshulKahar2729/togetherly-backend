import { Request, Response } from "express";
import { AppError, HttpStatus } from "../../errors/app-error";
import { ApiSuccessResponse } from "../../types/api";
import { usersService } from "./users.service";
import { UserWithSpace } from "./users.repository";

export const usersController = {
  async getUser(
    req: Request<{ id: string }>,
    res: Response<ApiSuccessResponse<UserWithSpace>>,
  ): Promise<void> {
    const user = await usersService.getById(req.params.id);
    if (!user) throw new AppError("User not found", HttpStatus.NOT_FOUND);
    res.json(new ApiSuccessResponse({ data: user, message: "User fetched successfully" }));
  },

  async createUser(
    req: Request<unknown, unknown, { name?: string; gender?: string; avatarSeed?: string }>,
    res: Response<ApiSuccessResponse<UserWithSpace>>,
  ): Promise<void> {
    const { name, gender, avatarSeed } = req.body;
    if (
      typeof name !== "string" || !name.trim() ||
      (gender !== "woman" && gender !== "man") ||
      typeof avatarSeed !== "string" || !avatarSeed.trim()
    ) {
      throw new AppError("name, gender (woman|man), and avatarSeed are required", HttpStatus.BAD_REQUEST);
    }
    const user = await usersService.createUser({ name, gender, avatarSeed });
    res.status(201).json(new ApiSuccessResponse({ data: user, message: "User created successfully" }));
  },

  async updateUser(
    req: Request<{ id: string }, unknown, { name?: string; gender?: string; avatarSeed?: string }>,
    res: Response<ApiSuccessResponse<UserWithSpace>>,
  ): Promise<void> {
    const { name, gender, avatarSeed } = req.body;
    if (
      gender !== undefined && gender !== "woman" && gender !== "man"
    ) {
      throw new AppError("gender must be 'woman' or 'man'", HttpStatus.BAD_REQUEST);
    }
    const user = await usersService.updateUser(req.params.id, {
      name,
      gender: gender as "woman" | "man" | undefined,
      avatarSeed,
    });
    if (!user) throw new AppError("User not found", HttpStatus.NOT_FOUND);
    res.json(new ApiSuccessResponse({ data: user, message: "User updated successfully" }));
  },
};
