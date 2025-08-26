const mongoose = require("mongoose");

const weddingSchema = new mongoose.Schema({
  coupleName: { type: String, required: true },
  description: { type: String },
  date: { type: Date },
  imageUrl: { type: String, required: true }, // This will be the cover image
  slug: { type: String, required: true, unique: true },
}, { timestamps: true });

module.exports = mongoose.model("Wedding", weddingSchema);
  

