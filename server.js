import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import driverRoutes from "./routes/driversRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/drivers", driverRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
