const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const mongoose = require("mongoose");
const User = require("../models/user");

// local strategy that checks the email and password against users collection...
passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
    },
    async (username, password, done) => {
      try {
        const q = await User.findOne({ email: username }).exec();

        // no user with that email.
        if (!q) {
          return done(null, false, {
            message: "Incorrect username.",
          });
        }
        // user exists but the password hash doesnt match..
        if (!q.validPassword(password)) {
          return done(null, false, {
            message: "Incorrect password.",
          });
        }
        return done(null, q);
      } catch (err) {
        // database problem pass the error back to the login controller
        return done(err);
      }
    },
  ),
);
