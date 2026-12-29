const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "student.txt");

async function main() {
  try {
    // Create
    await fs.writeFile(filePath, "Name: Mohit\nCourse: B.Tech CSE\n", "utf8");
    console.log("File created");

    // Read
    let content = await fs.readFile(filePath, "utf8");
    console.log("File content:\n" + content);

    // Update
    await fs.appendFile(filePath, "College: ABES Engineering College\n", "utf8");
    content = await fs.readFile(filePath, "utf8");
    console.log("Updated content:\n" + content);

    // Delete
    await fs.unlink(filePath);
    console.log("File deleted");
  } catch (error) {
    console.error("File operation failed:", error.message);
  }
}

main();
