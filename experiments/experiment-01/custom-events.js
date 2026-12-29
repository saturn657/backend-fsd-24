const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("greet", name => console.log(`Hello, ${name}`));
emitter.on("exit", code => console.log(`Exit event received with code ${code}`));
emitter.emit("greet", "Mohit");
emitter.emit("exit", 0);
