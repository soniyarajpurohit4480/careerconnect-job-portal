import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema({
  email: String,
  jobId: String,
  appliedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Application ||
  mongoose.model("Application", ApplicationSchema);