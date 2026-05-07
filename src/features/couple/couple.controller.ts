import { Request, Response } from "express";
import { AppError, HttpStatus } from "../../errors/app-error";
import { ApiSuccessResponse } from "../../types/api";
import { coupleService, CoupleSummaryResult } from "./couple.service";

export const coupleController = {
  async getSummary(
    req: Request<unknown, unknown, unknown, { userId?: string }>,
    res: Response<ApiSuccessResponse<CoupleSummaryResult>>,
  ): Promise<void> {
    const { userId } = req.query;
    if (typeof userId !== "string" || !userId.trim()) {
      throw new AppError("userId query param is required", HttpStatus.BAD_REQUEST);
    }
    const summary = await coupleService.getSummary(userId);
    res.json(new ApiSuccessResponse({ data: summary, message: "Couple summary fetched" }));
  },
};
