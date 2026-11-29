// db.js handles the connection between my express app and mongodb using mongoose
const mongoose = require("mongoose");

// uses DB_HOST if its setotherwise my own machine
// 127.0.0.1 instead of localhost so node doesnt try ipv6 first and fail
const host = process.env.DB_HOST || "127.0.0.1";
const dbURI = `mongodb://${host}/travlr`;
const readLine = require("readline");

// Build the connection string and set the connection timeout.
// then waits 1 second then connects and catches the error if mongodb isn't running..
const connect = () => {
  setTimeout(() => {
    mongoose.connect(dbURI, {}).catch((err) => {
      console.log("Mongoose initial connection error: ", err.message);
    });
  }, 1000);
};

// Monitor connection events.
mongoose.connection.on("connected", () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on("error", (err) => {
  console.log("Mongoose connection error: ", err);
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongoose disconnected");
});

// Windows specific listener (this doesnt do anything on my mac but I kept it from the guide)
if (process.platform === "win32") {
  const r1 = readLine.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  r1.on("SIGINT", () => {
    process.emit("SIGINT");
  });
}

// Configure for Graceful Shutdown newer versions of mongoose dont take a callback in close() so I'm using async/await
const gracefulShutdown = async (msg) => {
  await mongoose.connection.close();
  console.log(`Mongoose disconnected through ${msg}`);
};

// Event Listeners to process graceful shutdowns
// Shutdown invoked by nodemon signal...
process.once("SIGUSR2", async () => {
  await gracefulShutdown("nodemon restart");
  process.kill(process.pid, "SIGUSR2");
});

// Shutdown invoked by app termination (ctrl + c)
process.on("SIGINT", async () => {
  await gracefulShutdown("app termination");
  process.exit(0);
});

// Shutdown invoked by container termination
process.on("SIGTERM", async () => {
  await gracefulShutdown("app shutdown");
  process.exit(0);
});

// Make initial connection to db
connect();

// Import Mongoose schema..
require("./travlr");
module.exports = mongoose;
