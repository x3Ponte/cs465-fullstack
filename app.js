var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

// Define routers
// website routes live in app_server
var indexRouter = require("./app_server/routes/index");
var usersRouter = require("./app_server/routes/users");
var travelRouter = require("./app_server/routes/travel");
// API routes live in app_api now
var apiRouter = require("./app_api/routes/index");

// pulling in hbs directly so I can register my partials folder below
var handlebars = require("hbs");

// Bring in the database
// db.js moved to app_api along with the rest of the models
require("./app_api/models/db");

var app = express();

// view engine setup, pointing express at the views folder inside app_server
app.set("views", path.join(__dirname, "app_server", "views"));

// register handlebars partials (https://www.npmjs.com/package/hbs)
handlebars.registerPartials(__dirname + "/app_server/views/partials");

app.set("view engine", "hbs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Enable cors so the angular admin site on port 4200 can call my API..
app.use("/api", (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:4200");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization",
  );
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  next();
});

// wire-up routes to controllers
app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/travel", travelRouter);
// anything starting with /api goes to the API router
app.use("/api", apiRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
