const mongoose = require("mongoose");

async function setupDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB"
    );

    const database = mongoose.connection.db;
    const collections = await database.listCollections({ name: "students" }).toArray();

    if (collections.length === 0) {
      await database.createCollection("students");
      console.log("students collection created");
    } else {
      console.log("students collection already exists");
    }

    console.log("Database ready:", database.databaseName);
  } catch (error) {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

setupDatabase();
