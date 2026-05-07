import { Request, Response } from "express";
import { AppError, HttpStatus } from "../../errors/app-error";
import { ApiSuccessResponse } from "../../types/api";
import { Space } from "../../db/schema";
import { spacesService } from "./spaces.service";

export const spacesController = {
  async getSpace(
    req: Request<{ id: string }>,
    res: Response<ApiSuccessResponse<Space>>,
  ): Promise<void> {
    const space = await spacesService.getById(req.params.id);
    if (!space) throw new AppError("Space not found", HttpStatus.NOT_FOUND);
    res.json(new ApiSuccessResponse({ data: space, message: "Space fetched successfully" }));
  },

  async createSpace(
    req: Request<unknown, unknown, { userId?: string }>,
    res: Response<ApiSuccessResponse<Space>>,
  ): Promise<void> {
    const { userId } = req.body;
    if (typeof userId !== "string" || !userId.trim()) {
      throw new AppError("userId is required", HttpStatus.BAD_REQUEST);
    }
    const space = await spacesService.createSpace(userId);
    res.status(201).json(new ApiSuccessResponse({ data: space, message: "Space created successfully" }));
  },

  async joinSpace(
    req: Request<unknown, unknown, { userId?: string; inviteCode?: string }>,
    res: Response<ApiSuccessResponse<Space>>,
  ): Promise<void> {
    const { userId, inviteCode } = req.body;
    if (typeof userId !== "string" || !userId.trim()) {
      throw new AppError("userId is required", HttpStatus.BAD_REQUEST);
    }
    if (typeof inviteCode !== "string" || !inviteCode.trim()) {
      throw new AppError("inviteCode is required", HttpStatus.BAD_REQUEST);
    }
    const space = await spacesService.joinSpace(userId, inviteCode);
    res.json(new ApiSuccessResponse({ data: space, message: "Joined space successfully" }));
  },
};
