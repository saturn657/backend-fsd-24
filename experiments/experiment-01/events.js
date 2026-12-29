const EventEmitter = require("events");

const emitter = new EventEmitter();

// Custom EventEmitter: greet and exit
emitter.on("greet", (name) => {
  console.log(`Hello, ${name}`);
});

emitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}`);
});

emitter.emit("greet", "Mohit");
emitter.emit("exit", 0);

// DOM-like event handling in Node.js
const button = new EventEmitter();

button.on("click", () => console.log("Button clicked"));
button.on("mouseenter", () => console.log("Mouse entered the button"));

button.emit("mouseenter");
button.emit("click");

// Event loop: synchronous code, nextTick, promises, immediate and timeout
console.log("Synchronous: start");

setTimeout(() => console.log("setTimeout callback"), 0);
setImmediate(() => console.log("setImmediate callback"));

Promise.resolve().then(() => console.log("Promise microtask"));
process.nextTick(() => console.log("process.nextTick callback"));

console.log("Synchronous: end");
