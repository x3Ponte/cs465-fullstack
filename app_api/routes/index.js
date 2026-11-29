const express = require("express"); // Express app
const router = express.Router(); // Router logic

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");

// define route for our trips endpoint
// I'm using a plural noun for the collection and the trip code as the parameter
router.route("/trips").get(tripsController.tripsList); // GET Method routes tripsList

// GET Method routes tripsFindByCode - requires parameter
router.route("/trips/:tripCode").get(tripsController.tripsFindByCode);

module.exports = router;
