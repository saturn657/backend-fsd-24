const { Student, connect, disconnect } = require("../database");
async function run() {
  try {
    await connect();
    const student = await Student.findOneAndDelete({ name: "Meera" });
    console.log("Deleted student:", student);
  } catch (error) {
    console.error("Delete failed:", error.message);
    process.exitCode = 1;
  } finally {
    await disconnect();
  }
}
run();
