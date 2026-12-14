const mongoose = require("mongoose");
// crypto is built into node so it handles the salting and hashing
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

// each user stores a name and email plus a hash and salt instead of the real password
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  hash: String,
  salt: String,
});

// Method to set the password on this record. makes a random 16 byte salt and then from there hashes the password with it
userSchema.methods.setPassword = function (password) {
  this.salt = crypto.randomBytes(16).toString("hex");
  this.hash = crypto
    .pbkdf2Sync(password, this.salt, 1000, 64, "sha512")
    .toString("hex");
};

// Method to compare entered password against stored hash. Then hashes what was typed with the same salt and checks if it matches...
userSchema.methods.validPassword = function (password) {
  var hash = crypto
    .pbkdf2Sync(password, this.salt, 1000, 64, "sha512")
    .toString("hex");
  return this.hash === hash;
};

// Method to generate a json web token for the current record.
userSchema.methods.generateJWT = function () {
  return jwt.sign(
    {
      // Payload for our json web token
      _id: this._id,
      email: this.email,
      name: this.name,
    },
    process.env.JWT_SECRET, // SECRET stored in .env file
    { expiresIn: "1h" },
  ); // Token expires an hour from creation..
};

const User = mongoose.model("users", userSchema);
module.exports = User;
