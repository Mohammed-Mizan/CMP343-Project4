// Connect to Postgres using the node-postgres package

const POOL = require("pg").Pool;

const pool = new POOL({
    user: "me",
    host: "localhost",
    database: "favlinks",
    password: "password",
    port: 5432,
})

//Create all the functions that will be request handlers in our express server

// Create a new link in the db

// Read all the data from db 

const createLink = (request, response) => {
    // take the data the user passes us and insert it into our table
    const name = request.body.name
    const URL = request.body.URL

    pool.query('INSERT INTO links (name, URL) VALUES ($1, $2)', 
        [name, URL], 
        (error, results) => {
        if (error) {
            throw error;
        }
        response.status(201).send(`Link added with ID: ${results.insertId}`);
    })
}

const getLinks = (request, response) => {
    //get back all the data currently in the database
    pool.query('SELECT * FROM links ORDER BY id ASC', (error, results) => {
        if (error) {
            throw error;
        }
        response.status(200).json(results.rows);
    })
}


// Update a link in the db

// Delete a link in the db



module.exports = {
    getLinks,
    createLink,
}