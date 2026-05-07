import { NextFunction, Request, Response } from "express";
import { AppError, HttpStatus } from "../errors/app-error";
import { ApiErrorResponse } from "../types/api";

export const notFoundHandler = (_req: Request, res: Response<ApiErrorResponse>): void => {
  const err = new AppError("Route not found", HttpStatus.NOT_FOUND);
  res.status(err.statusCode).json(new ApiErrorResponse({ err }));
};

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response<ApiErrorResponse>,
  _next: NextFunction,
): void => {
  const appError =
    err instanceof AppError
      ? err
      : new AppError(err instanceof Error ? err.message : "Internal server error", HttpStatus.INTERNAL_SERVER_ERROR);

  res.status(appError.statusCode).json(new ApiErrorResponse({ err: appError }));
};
