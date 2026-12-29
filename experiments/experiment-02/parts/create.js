const fs = require("fs/promises");
const path = require("path");
async function run() {
  const file = path.join(__dirname, "..", "student.txt");
  await fs.writeFile(file, "Name: Mohit\nCourse: B.Tech CSE\n", "utf8");
  console.log("File created");
}
run().catch(error => console.error(error.message));
