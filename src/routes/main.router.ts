import { Router } from "express";
import { healthRouter } from "../features/health/health.route";
import { usersRouter } from "../features/users/users.route";
import { spacesRouter } from "../features/spaces/spaces.route";
import { coupleRouter } from "../features/couple/couple.route";

const router = Router();

router.use("/health", healthRouter);
router.use("/users", usersRouter);
router.use("/spaces", spacesRouter);
router.use("/couple", coupleRouter);

export { router as mainRouter };
