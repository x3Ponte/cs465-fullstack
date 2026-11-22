const mongoose = require("mongoose");

// Defines the trip schema
// every field is required so mongoose will reject a trip thats missing anything code and name are indexed so lookups on those are faster
const tripSchema = new mongoose.Schema({
  code: { type: String, required: true, index: true },
  name: { type: String, required: true, index: true },
  length: { type: String, required: true },
  // start is stored as a real date (ISO format) instead of just text
  start: { type: Date, required: true },
  resort: { type: String, required: true },
  perPerson: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
});

// this just creates the Trip model and mongodb stores these in a collection called trips
const Trip = mongoose.model("trips", tripSchema);
module.exports = Trip;
