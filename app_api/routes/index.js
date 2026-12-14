const express = require("express"); // Express app
const router = express.Router(); // Router logic
const jwt = require("jsonwebtoken"); // Enable json web tokens...

// This is where we import the controllers we will route
const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

// Method to authenticate jwt
// runs before any route that changes data and blocks it with a 401 if the token is bad
function authenticateJWT(req, res, next) {
  // console.log('In Middleware');

  const authHeader = req.headers["authorization"];
  // console.log('Auth Header: ' + authHeader);

  if (authHeader == null) {
    console.log("Auth Header Required but NOT PRESENT!");
    return res.status(401).json({ message: "Auth header required" });
  }

  // the header looks like "Bearer <token>" so I grab the second part
  const token = authHeader.split(" ")[1];
  // console.log('Token: ' + token);

  if (token == null) {
    console.log("Null Bearer Token");
    return res.status(401).json({ message: "Bearer token required" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
    if (err) {
      // broken / tampered with / or expired token
      return res.status(401).json({ message: "Token Validation Error!" });
    }
    req.auth = verified; // Set the auth param to the decoded object..
    next(); // only move on to the controller once the token checks out
  });
}

// define routes for registration and login endpoints.
router.route("/register").post(authController.register);
router.route("/login").post(authController.login);

// define route for our trips endpoint
router
  .route("/trips")
  .get(tripsController.tripsList) // GET is public so customers can still browse
  .post(authenticateJWT, tripsController.tripsAddTrip); // POST needs a valid token

// GET Method routes tripsFindByCode requires parameter
// PUT and DELETE change data so they need a valid token too
router
  .route("/trips/:tripCode")
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, tripsController.tripsUpdateTrip)
  .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
