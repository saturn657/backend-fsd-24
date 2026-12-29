const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true }
});

const Student = mongoose.model("Student", studentSchema);

async function runCrud() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB"
    );

    await Student.deleteMany({});
    await Student.insertMany([
      { name: "Aarav", age: 19, course: "CSE" },
      { name: "Diya", age: 21, course: "IT" },
      { name: "Kabir", age: 22, course: "CSE" },
      { name: "Meera", age: 20, course: "ECE" },
      { name: "Rohan", age: 23, course: "CSE" }
    ]);
    console.log("Inserted five student records");

    const olderStudents = await Student.find({ age: { $gt: 20 } });
    console.log("Students older than 20:", olderStudents);

    const updatedStudent = await Student.findOneAndUpdate(
      { name: "Aarav" },
      { $set: { age: 20 } },
      { new: true }
    );
    console.log("Updated student:", updatedStudent);

    const deletedStudent = await Student.findOneAndDelete({ name: "Meera" });
    console.log("Deleted student:", deletedStudent);
  } catch (error) {
    console.error("CRUD operation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runCrud();
