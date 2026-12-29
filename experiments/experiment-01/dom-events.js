const EventEmitter = require("events");
const button = new EventEmitter();
button.on("click", () => console.log("Button clicked"));
button.on("mouseenter", () => console.log("Mouse entered the button"));
button.on("mouseleave", () => console.log("Mouse left the button"));
button.emit("mouseenter");
button.emit("click");
button.emit("mouseleave");
