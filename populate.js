const mongoose = require("mongoose");
require("dotenv").config();

const Game = require("./models/Game");

const games = [
  {
    title: "The Witcher 3",
    genre: "RPG",
    platform: "PC",
    releaseYear: 2015,
    rating: 9.5,
    publisher: "CD Projekt",
    multiplayer: false,
  },
  {
    title: "Elden Ring",
    genre: "RPG",
    platform: "PlayStation",
    releaseYear: 2022,
    rating: 9.6,
    publisher: "FromSoftware",
    multiplayer: true,
  },
  {
    title: "FIFA 24",
    genre: "Sports",
    platform: "PlayStation",
    releaseYear: 2023,
    rating: 7.8,
    publisher: "EA Sports",
    multiplayer: true,
  },
  {
    title: "Call of Duty: Modern Warfare",
    genre: "Shooter",
    platform: "PC",
    releaseYear: 2019,
    rating: 8.2,
    publisher: "Activision",
    multiplayer: true,
  },
  {
    title: "GTA V",
    genre: "Action",
    platform: "PC",
    releaseYear: 2013,
    rating: 9.4,
    publisher: "Rockstar Games",
    multiplayer: true,
  },
  {
    title: "God of War",
    genre: "Action",
    platform: "PlayStation",
    releaseYear: 2018,
    rating: 9.3,
    publisher: "Sony",
    multiplayer: false,
  },
  {
    title: "Red Dead Redemption 2",
    genre: "Action",
    platform: "Xbox",
    releaseYear: 2018,
    rating: 9.7,
    publisher: "Rockstar Games",
    multiplayer: true,
  },
  {
    title: "Cyberpunk 2077",
    genre: "RPG",
    platform: "PC",
    releaseYear: 2020,
    rating: 7.9,
    publisher: "CD Projekt",
    multiplayer: false,
  },
  {
    title: "Minecraft",
    genre: "Sandbox",
    platform: "PC",
    releaseYear: 2011,
    rating: 9.0,
    publisher: "Mojang",
    multiplayer: true,
  },
  {
    title: "Fortnite",
    genre: "Battle Royale",
    platform: "PC",
    releaseYear: 2017,
    rating: 8.1,
    publisher: "Epic Games",
    multiplayer: true,
  },
  {
    title: "Assassin's Creed Valhalla",
    genre: "Action",
    platform: "Xbox",
    releaseYear: 2020,
    rating: 8.4,
    publisher: "Ubisoft",
    multiplayer: false,
  },
  {
    title: "Horizon Zero Dawn",
    genre: "Action",
    platform: "PlayStation",
    releaseYear: 2017,
    rating: 8.9,
    publisher: "Sony",
    multiplayer: false,
  },
  {
    title: "League of Legends",
    genre: "MOBA",
    platform: "PC",
    releaseYear: 2009,
    rating: 8.5,
    publisher: "Riot Games",
    multiplayer: true,
  },
  {
    title: "Valorant",
    genre: "Shooter",
    platform: "PC",
    releaseYear: 2020,
    rating: 8.3,
    publisher: "Riot Games",
    multiplayer: true,
  },
  {
    title: "Dark Souls III",
    genre: "RPG",
    platform: "PlayStation",
    releaseYear: 2016,
    rating: 9.1,
    publisher: "FromSoftware",
    multiplayer: true,
  },
];

const populateDB = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
      throw new Error(
        "❌ MONGODB_URI is missing. Check your .env file (MONGODB_URI=...)"
      );
    }

    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB Atlas");

    await Game.deleteMany();
    console.log("🗑️ Existing games deleted");

    await Game.insertMany(games);
    console.log(`✅ Inserted ${games.length} games`);

    await mongoose.connection.close();
    console.log("🔌 Connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Populate error:", error.message);
    process.exit(1);
  }
};

populateDB();
