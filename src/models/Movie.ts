import mongoose, { Schema, model, models } from "mongoose";

const MovieSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  thumbnail: String,
  backdrop: String,
  category: { type: String, index: true },
  type: { type: String, enum: ["movie", "series"], default: "movie" },
  year: Number,
  rating: Number,
  isFeatured: { type: Boolean, default: false },
  stats: {
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Movie = models.Movie || model("Movie", MovieSchema);
export default Movie;
