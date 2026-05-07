import { Response, Router } from "express";
import { env } from "../../config/env";
import { ApiSuccessResponse } from "../../types/api";

interface HealthResponse {
  status: "ok";
  environment: string;
  uptimeInSeconds: number;
}

const router = Router();

router.get("/", (_req, res: Response<ApiSuccessResponse<HealthResponse>>) => {
  res.json(
    new ApiSuccessResponse({
      data: {
        status: "ok",
        environment: env.NODE_ENV,
        uptimeInSeconds: Math.round(process.uptime()),
      },
      message: "Server is healthy",
    }),
  );
});

export { router as healthRouter };
