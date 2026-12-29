const { Student, connect, disconnect } = require("../database");
async function run() {
  try {
    await connect();
    const student = await Student.findOneAndUpdate(
      { name: "Aarav" },
      { $set: { age: 20 } },
      { new: true }
    );
    console.log("Updated student:", student);
  } catch (error) {
    console.error("Update failed:", error.message);
    process.exitCode = 1;
  } finally {
    await disconnect();
  }
}
run();
