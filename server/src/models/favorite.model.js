const mongooes = require("mongoose");
const favoriteSchema = new mongooes.Schema(
  {
    user: {
      type: mongooes.Schema.Types.ObjectId,
      ref: user,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);
const favorite = mongooes.model("Favorite", favoriteSchema)
model.exports = favorite