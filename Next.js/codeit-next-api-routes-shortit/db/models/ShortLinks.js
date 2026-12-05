import mongoose from "mongoose";

const shortLinksSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    url: { type: String, default: "" },
    shortUrl: { type: String, default: "" },
  },
  { timestamps: true },
);

const ShortLinks =
  mongoose.models["ShortLinks"] ||
  mongoose.model("ShortLinks", shortLinksSchema);

export default ShortLinks;
