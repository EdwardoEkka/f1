import express from "express";
import {
  createDriver,
  getDrivers,
  getDriverById,
  updateDriver,
  deleteDriver,
  upload,
} from "../controllers/driversController.js";

const router = express.Router();

// CREATE (with file upload)
router.post("/", upload.single("image"), createDriver);

// READ ALL
router.get("/", getDrivers);

// READ ONE
router.get("/:id", getDriverById);

// UPDATE (with optional new image upload)
router.put("/:id", upload.single("image"), updateDriver);

// DELETE
router.delete("/:id", deleteDriver);

export default router;
