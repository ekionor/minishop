import express from "express";

import router from "./routes/health.route.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.use("/api", router);

app.use(errorHandler);

export default app;
