import { Router } from "express";
import { coupleController } from "./couple.controller";

const router = Router();

router.get("/summary", coupleController.getSummary);

export { router as coupleRouter };
