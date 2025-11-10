import mongoose from "mongoose";

const InfoSchema = new mongoose.Schema({
   name: { type: String, required: true },
   email: { type: String, required: true },
   contact: { type: String, required: true },
   fees: { type: Number, required: true },
}, { timestamps: true });

// ✅ Fix for OverwriteModelError in Next.js
const Info = mongoose.models.Info || mongoose.model("Info", InfoSchema);

export default Info;
