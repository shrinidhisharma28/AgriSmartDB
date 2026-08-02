import express from "express";
import cors from "cors";

import errorHandler from "./middleware/errorHandler.js";

import farmRoutes from "./routes/farm.routes.js";
import cropRoutes from "./routes/crop.routes.js";
import irrigationRoutes from "./routes/irrigation.routes.js";
import fertilizerApplicationRoutes from "./routes/fertilizerApplication.routes.js";
import harvestRoutes from "./routes/harvest.routes.js";
import yieldPredictionRoutes from "./routes/yieldPrediction.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import authRoutes from "./routes/auth.routes.js";
import cropMasterRoutes from "./routes/cropMaster.routes.js";
import fertilizerMasterRoutes from "./routes/fertilizerMaster.routes.js";
import smartPredictionRoutes from "./routes/smartPrediction.routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        project: "AgriSmartDB",
        version: "1.0.0",
        message: "Backend is running successfully."
    });
});

app.use("/api/farms", farmRoutes);
app.use(errorHandler);
app.use("/api/crops", cropRoutes);
app.use("/api/irrigations", irrigationRoutes);
app.use("/api/fertilizer-applications", fertilizerApplicationRoutes);
app.use("/api/harvests", harvestRoutes);
app.use("/api/yield-predictions", yieldPredictionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/crop-master",cropMasterRoutes);
app.use("/api/fertilizer-master",fertilizerMasterRoutes);
app.use("/api/smart-prediction",smartPredictionRoutes);

export default app;