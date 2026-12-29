const fs = require("fs/promises");
const path = require("path");
async function run() {
  const file = path.join(__dirname, "..", "student.txt");
  await fs.appendFile(file, "College: ABES Engineering College\n", "utf8");
  console.log("File updated");
}
run().catch(error => console.error(error.message));
