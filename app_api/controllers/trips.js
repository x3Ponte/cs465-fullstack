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

// GET /trips/:tripCode lists a single trip
// Regardless of outcome response must include HTML status code
// and json message to the requesting client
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

// POST /trips adds a new Trip
// Regardless of outcome response must include html status code
// and JSON message to the requesting client..
const tripsAddTrip = async (req, res) => {
  try {
    // building a new trip document out of the fields sent in the request body
    const newTrip = new Trip({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description,
    });

    // save() runs the schema validation, so a missing field throws an error
    const q = await newTrip.save();

    // 201 means the new trip was created
    return res.status(201).json(q);
  } catch (err) {
    // a missing required field or bad data comes back as a 400
    return res
      .status(400)
      .json({ message: "Error adding trip", error: err.message });
  }
};

// PUT: /trips/:tripCode This updates a Trip
// Regardless of outcome response must include html status code and json message to the requesting client
const tripsUpdateTrip = async (req, res) => {
  try {
    const q = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
      },
      // returns the trip after the update instead of the old version
      { returnDocument: "after", runValidators: true },
    ).exec();

    if (!q) {
      // no trip has that code
      return res
        .status(404)
        .json({ message: `Trip with code ${req.params.tripCode} not found` });
    } else {
      // Return resulting updated trip
      return res.status(200).json(q);
    }
  } catch (err) {
    return res
      .status(400)
      .json({ message: "Error updating trip", error: err.message });
  }
};

// /trips/:tripCode Deletes a Trip
// Regardless of outcome response must include html status code and json message to the requesting client.
const tripsDeleteTrip = async (req, res) => {
  try {
    // finds the trip by its code and removes it in one step
    const q = await Model.findOneAndDelete({
      code: req.params.tripCode,
    }).exec();

    if (!q) {
      // nothing was deleted because the code doesn't exist
      return res
        .status(404)
        .json({ message: `Trip with code ${req.params.tripCode} not found` });
    } else {
      // send back the trip that was removed
      return res
        .status(200)
        .json({ message: `Trip ${req.params.tripCode} deleted`, trip: q });
    }
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error deleting trip", error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip,
};
