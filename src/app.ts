import cors from "cors";
import express from "express";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { mainRouter } from "./routes/main.router";

export const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", mainRouter);

app.use(notFoundHandler);
app.use(errorHandler);
