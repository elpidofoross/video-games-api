const Game = require("../models/Game");

exports.createGame = async (req, res) => {
  try {
    const game = await Game.create(req.body);

    res.status(201).json({
      status: "success",
      data: game,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getGames = async (req, res) => {
  try {
    const games = await Game.find();

    res.status(200).json({
      status: "success",
      results: games.length,
      data: games,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


exports.getGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        status: "fail",
        message: "Game not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: game,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateGame = async (req, res) => {
  try {
    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedGame) {
      return res.status(404).json({
        status: "fail",
        message: "Game not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: updatedGame,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};


exports.deleteGame = async (req, res) => {
  try {
    const deletedGame = await Game.findByIdAndDelete(req.params.id);

    if (!deletedGame) {
      return res.status(404).json({
        status: "fail",
        message: "Game not found",
      });
    }

    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


exports.getTopRatedGames = async (req, res) => {
  try {
    const games = await Game.aggregate([
      { $sort: { rating: -1 } },
      { $limit: 5 },
    ]);

    res.status(200).json({
      status: "success",
      results: games.length,
      data: games,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


exports.getGamesByGenre = async (req, res) => {
  try {
    const result = await Game.aggregate([
      {
        $group: {
          _id: "$genre",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      status: "success",
      data: result,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


exports.getAvgRatingByPlatform = async (req, res) => {
  try {
    const result = await Game.aggregate([
      {
        $group: {
          _id: "$platform",
          avgRating: { $avg: "$rating" },
        },
      },
    ]);

    res.status(200).json({
      status: "success",
      data: result,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


exports.getTopRatedGames = async (req, res) => {
  try {
    const top = await Game.aggregate([
      { $match: { rating: { $ne: null } } },
      { $sort: { rating: -1 } },
      { $limit: 5 },
      {
        $project: {
          title: 1,
          genre: 1,
          platform: 1,
          releaseYear: 1,
          rating: 1,
          publisher: 1,
          multiplayer: 1,
        },
      },
    ]);

    res.status(200).json({ status: "success", results: top.length, data: top });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err.message });
  }
};


exports.getGamesCountByGenre = async (req, res) => {
  try {
    const stats = await Game.aggregate([
      { $match: { genre: { $ne: null } } },
      {
        $group: {
          _id: "$genre",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      {
        $project: {
          _id: 0,
          genre: "$_id",
          count: 1,
        },
      },
    ]);

    res.status(200).json({ status: "success", results: stats.length, data: stats });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err.message });
  }
};


exports.getAvgRatingByPlatform = async (req, res) => {
  try {
    const stats = await Game.aggregate([
      { $match: { platform: { $ne: null }, rating: { $ne: null } } },
      {
        $group: {
          _id: "$platform",
          avgRating: { $avg: "$rating" },
          count: { $sum: 1 },
        },
      },
      { $sort: { avgRating: -1 } },
      {
        $project: {
          _id: 0,
          platform: "$_id",
          avgRating: { $round: ["$avgRating", 2] },
          count: 1,
        },
      },
    ]);

    res.status(200).json({ status: "success", results: stats.length, data: stats });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err.message });
  }
};
