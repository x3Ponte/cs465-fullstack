const express = require("express"); // Express app
const router = express.Router(); // Router logic

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");

// define route for our trips endpoint
router
  .route("/trips")
  .get(tripsController.tripsList) // get method routes tripsList
  .post(tripsController.tripsAddTrip); // post method adds a trip..

// GET/PUT/DELETE methods all need the tripCode parameter
router
  .route("/trips/:tripCode")
  .get(tripsController.tripsFindByCode) // GET method finds one trip
  .put(tripsController.tripsUpdateTrip) // PUT method updates a trip
  .delete(tripsController.tripsDeleteTrip); // DELETE method removes a trip

module.exports = router;
