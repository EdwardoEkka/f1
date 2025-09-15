import mongoose from "mongoose";

const driverSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    secondName: { type: String, required: true },
    teamName: { type: String, required: true },
    image: { type: String, required: true }, // Neon Storage URL
    jerseyNo: { type: Number, required: true },
    countryFlag: { type: String, required: true },
    colorHexCode: { type: String, required: true },
    font: { type: String, required: true },
  },
  { timestamps: true }
);

const Driver = mongoose.model("driver", driverSchema);

export default Driver;
