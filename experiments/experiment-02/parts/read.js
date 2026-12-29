const fs = require("fs/promises");
const path = require("path");
async function run() {
  const file = path.join(__dirname, "..", "student.txt");
  console.log(await fs.readFile(file, "utf8"));
}
run().catch(error => console.error(error.message));
