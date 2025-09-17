const dotenv = require("dotenv");
const connectToDatabase = require("./src/database/connect");

dotenv.config();

connectToDatabase();


// EXEMPLOS DE MÓDULOS

//const { Person } = require("./person");

// require('./modules/path');
// require("./modules/fs");
// require("./modules/http");

require("./modules/express");

//const person = new Person("John");
