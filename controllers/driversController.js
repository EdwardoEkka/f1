import Driver from "../models/driversModel.js";
import { supabase } from "../supabaseClient.js";
import { v4 as uuidv4 } from "uuid";
import multer from "multer";

// Multer setup (store file in memory before upload to Supabase)
const storage = multer.memoryStorage();
export const upload = multer({ storage });

// CREATE
export const createDriver = async (req, res) => {
  try {
    const file = req.file; // image file from form-data
    if (!file) {
      return res.status(400).json({ error: "Image file is required" });
    }

    const fileName = `${uuidv4()}-${file.originalname}`;

    const { error: uploadError } = await supabase.storage
      .from("static-images") // bucket name
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
      });

    if (uploadError) {
      return res.status(500).json({ error: uploadError.message });
    }

    const { data: publicData } = supabase.storage
      .from("static-images")
      .getPublicUrl(fileName);

    const driver = new Driver({
      ...req.body,
      image: publicData.publicUrl, // save public URL in DB
    });

    await driver.save();
    res.status(201).json(driver);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// READ ALL
export const getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ONE
export const getDriverById = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });
    res.json(driver);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE (with optional new image upload)
export const updateDriver = async (req, res) => {
  try {
    let updateData = { ...req.body };

    if (req.file) {
      const fileName = `${uuidv4()}-${req.file.originalname}`;

      const { error: uploadError } = await supabase.storage
        .from("static-images")
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
        });

      if (uploadError) {
        return res.status(500).json({ error: uploadError.message });
      }

      const { data: publicData } = supabase.storage
        .from("static-images")
        .getPublicUrl(fileName);

      updateData.image = publicData.publicUrl;
    }

    const driver = await Driver.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!driver) return res.status(404).json({ message: "Driver not found" });

    res.json(driver);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE
export const deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findByIdAndDelete(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });
    res.json({ message: "Driver deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
