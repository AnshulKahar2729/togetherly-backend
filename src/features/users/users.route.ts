import { Router } from "express";
import { usersController } from "./users.controller";

const router = Router();

router.get("/:id", usersController.getUser);
router.post("/", usersController.createUser);
router.patch("/:id", usersController.updateUser);

export { router as usersRouter };
