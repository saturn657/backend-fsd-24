console.log("Event loop execution order demo");
console.log("Synchronous: start");
setTimeout(() => console.log("setTimeout callback"), 0);
setImmediate(() => console.log("setImmediate callback"));
Promise.resolve().then(() => console.log("Promise microtask"));
process.nextTick(() => console.log("process.nextTick callback"));
console.log("Synchronous: end");
