import mongoose, { Schema, model, models } from "mongoose";

const ServerSchema = new Schema({
  movieId: { type: Schema.Types.ObjectId, ref: "Movie", required: true, index: true },
  name: { type: String, required: true }, // e.g., "Server 1", "HD Source"
  url: { type: String, required: true }, // .m3u8 link
  status: { type: String, enum: ["online", "offline"], default: "online" },
  lastChecked: { type: Date, default: Date.now },
  priority: { type: Number, default: 1 } // Lower numbers = higher priority
});

const Server = models.Server || model("Server", ServerSchema);
export default Server;
