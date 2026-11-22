// just a quick test script to make sure I can pull the trips back out of mongodb as JSON...
const Mongoose = require("./db");
const Trip = require("./travlr");

const readTrips = async () => {
  // find() with an empty filter grabs every trip lean() returns plain objects
  const trips = await Trip.find({}).lean();
  console.log(`Found ${trips.length} trips in the database:`);
  console.log(JSON.stringify(trips, null, 2));
};

readTrips()
  .then(async () => {
    await Mongoose.connection.close();
    process.exit(0);
  })
  .catch(async (err) => {
    console.log("Error reading trips: ", err.message);
    await Mongoose.connection.close();
    process.exit(1);
  });
