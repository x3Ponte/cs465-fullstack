// the API endpoint the website pulls trips from now instead of the json file
const tripsEndpoint = "http://localhost:3000/api/trips";
const options = {
  method: "GET",
  headers: {
    Accept: "application/json",
  },
};

// old way of reading trips straight from the file just keeping it commented out for reference..
// var fs = require('fs');
// var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* GET travel view */
// async so I can await the fetch call to the API before rendering the page.
const travel = async function (req, res, next) {
  // console.log('TRAVEL CONTROLLER BEGIN');
  await fetch(tripsEndpoint, options)
    .then((response) => response.json())
    .then((json) => {
      // console.log(json);
      let message = null;
      // if the API didnt send back an array then something went wrong
      if (!(json instanceof Array)) {
        message = json.message || "API lookup error";
        json = [];
      } else {
        // got an array but it's empty... so then theres nothing to show
        if (!json.length) {
          message = "No trips exist in our database!";
        }
      }
      res.render("travel", { title: "Travlr Getaways", trips: json, message });
    })
    // if the API cant be reached at all then send back a 500
    .catch((err) => res.status(500).send(err.message));
  // console.log('TRAVEL CONTROLLER AFTER RENDER');
};

module.exports = {
  travel,
};
