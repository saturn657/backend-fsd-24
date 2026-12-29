const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true }
});
const Student = mongoose.model("Student", studentSchema);
async function connect() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB");
}
async function disconnect() {
  await mongoose.disconnect();
}
module.exports = { Student, connect, disconnect };
