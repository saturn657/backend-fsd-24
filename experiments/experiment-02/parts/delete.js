const fs = require("fs/promises");
const path = require("path");
async function run() {
  const file = path.join(__dirname, "..", "student.txt");
  await fs.unlink(file);
  console.log("File deleted");
}
run().catch(error => console.error(error.message));
