const express = require("express");
const router = express.Router();

const {
  createGame,
  getGames,
  getGame,
  updateGame,
  deleteGame,
  getTopRatedGames,
  getGamesByGenre,
  getAvgRatingByPlatform,
} = require("../controllers/gameController");

router.get("/top-rated", getTopRatedGames);
router.get("/by-genre", getGamesByGenre);
router.get("/avg-rating-by-platform", getAvgRatingByPlatform);

router.route("/")
  .get(getGames)
  .post(createGame);

router.route("/:id")
  .get(getGame)
  .patch(updateGame)
  .delete(deleteGame);

module.exports = router;
