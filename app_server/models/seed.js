// Bring in the DB connection and the trip schema..
const Mongoose = require("./db");
const Trip = require("./travlr");

// Read seed data from json file.
var fs = require("fs");
var trips = JSON.parse(fs.readFileSync("./data/trips.json", "utf8"));

// deletes any existing records then insert seed data
// this way I dont end up getting duplicates if I run the script more than once
const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

// Close the mongoDB connection and exit. if something fails (like mongodb not running) it logs the error instead of failing silently
seedDB()
  .then(async () => {
    console.log(`Seeded ${trips.length} trips into the database`);
    await Mongoose.connection.close();
    process.exit(0);
  })
  .catch(async (err) => {
    console.log("Error seeding the database: ", err.message);
    await Mongoose.connection.close();
    process.exit(1);
  });
