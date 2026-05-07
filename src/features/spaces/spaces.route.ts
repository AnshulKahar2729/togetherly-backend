import { Router } from "express";
import { spacesController } from "./spaces.controller";

const router = Router();

router.get("/:id", spacesController.getSpace);
router.post("/", spacesController.createSpace);
router.post("/join", spacesController.joinSpace);

export { router as spacesRouter };
