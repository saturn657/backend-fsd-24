const { Student, connect, disconnect } = require("../database");
async function run() {
  try {
    await connect();
    const result = await Student.insertMany([
      { name: "Aarav", age: 19, course: "CSE" },
      { name: "Diya", age: 21, course: "IT" },
      { name: "Kabir", age: 22, course: "CSE" },
      { name: "Meera", age: 20, course: "ECE" },
      { name: "Rohan", age: 23, course: "CSE" }
    ]);
    console.log("Inserted five students:", result);
  } catch (error) {
    console.error("Insert failed:", error.message);
    process.exitCode = 1;
  } finally {
    await disconnect();
  }
}
run();
