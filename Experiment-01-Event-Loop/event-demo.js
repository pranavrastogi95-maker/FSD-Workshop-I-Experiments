const { EventEmitter } = require("node:events");

/**
 * Registers custom lifecycle listeners and triggers greet and exit events.
 */
function runCustomLifecycleEvents() {
  const appEmitter = new EventEmitter();

  appEmitter.on("greet", (studentName) => {
    console.log(`Hello, ${studentName}!`);
  });

  appEmitter.once("exit", (exitCode) => {
    console.log(`Exit event received with code ${exitCode}.`);
  });

  appEmitter.emit("greet", "Student");
  appEmitter.emit("exit", 0);
}

/**
 * Simulates DOM-like multiple event listeners attached to a UI button.
 */
function simulateDomButtonClick() {
  const buttonEmitter = new EventEmitter();

  const handleActionLog = () => console.log("Listener 1: button clicked");
  const handleUiRefresh = () => console.log("Listener 2: update interface");

  buttonEmitter.on("click", handleActionLog);
  buttonEmitter.on("click", handleUiRefresh);

  buttonEmitter.emit("click");
}

/**
 * Demonstrates Node.js event loop execution priority across sync, nextTick,
 * timer, and check phases.
 */
function demonstrateEventLoop() {
  console.log("1. Synchronous start");

  process.nextTick(() => {
    console.log("2. process.nextTick callback");
  });

  setTimeout(() => {
    console.log("3. setTimeout callback");
  }, 0);

  setImmediate(() => {
    console.log("4. setImmediate callback");
  });

  console.log("5. Synchronous end");
}

runCustomLifecycleEvents();
simulateDomButtonClick();
demonstrateEventLoop();
