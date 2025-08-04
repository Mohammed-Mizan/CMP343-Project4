const express = require("express");

const app = express();

const path = require("path");

const db = require("./queries");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// host react app as static files
app.use(express.static(path.resolve(__dirname, "./client/build")));

const PORT = 9001;


//Routes
app.get("/", (req, res) => {
    // we'll do some stuff here
    res.sendFile(path.resolve(__dirname, "./client/build", "index.html"));
})


//CURD
// CREATE - add data to db
// READ - get data from db
app.get('/links', db.getLinks);
app.post('/new', db.createLink);
// UPDATE - update data in db
// DELETE - remove data from db

// Starting Express on our PORT
app. listen(PORT, () => {
    console.log(`The app is running on port ${PORT}`);
})
