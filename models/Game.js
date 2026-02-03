const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      required: true,
    },
    platform: {
      type: String,
      required: true,
    },
    releaseYear: Number,
    rating: {
      type: Number,
      min: 0,
      max: 10,
    },
    publisher: String,
    multiplayer: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Game", gameSchema);
