const { Student, connect, disconnect } = require("../database");
async function run() {
  try {
    await connect();
    console.log(await Student.find({ age: { $gt: 20 } }));
  } catch (error) {
    console.error("Find failed:", error.message);
    process.exitCode = 1;
  } finally {
    await disconnect();
  }
}
run();
