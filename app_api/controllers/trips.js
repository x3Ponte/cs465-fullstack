const mongoose = require("mongoose");
const Trip = require("../models/travlr"); // Register model
const Model = mongoose.model("trips");

// GET: /trips lists all the trips..
// Regardless of outcome response must include HTML status code and JSON message to the requesting client
const tripsList = async (req, res) => {
  try {
    const q = await Model.find({}) // No filter, return all records
      .exec();

    // Uncomment the following line to show results of query
    // on the console
    // console.log(q);

    // find() gives back an empty array instead of null when nothing matches,
    // so I'm checking the length to catch an empty database
    if (!q || q.length === 0) {
      return res
        .status(404)
        .json({ message: "No trips found in the database" });
    } else {
      // Return resulting trip list
      return res.status(200).json(q);
    }
  } catch (err) {
    // something went wrong talking to mongodb, so I send back a 500
    return res
      .status(500)
      .json({ message: "Error retrieving trips", error: err.message });
  }
};

// GET: /trips/:tripCode - lists a single trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
  try {
    const q = await Model.find({ code: req.params.tripCode }) // Return single record
      .exec();

    // Uncomment the following line to show results of query
    // on the console
    // console.log(q);

    // same deal here, a code that doesn't exist comes back as an empty array
    if (!q || q.length === 0) {
      return res
        .status(404)
        .json({ message: `Trip with code ${req.params.tripCode} not found` });
    } else {
      // Return the matching trip
      return res.status(200).json(q);
    }
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error retrieving trip", error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
};
