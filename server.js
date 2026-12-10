const express = require("express");
const dotenv = require("dotenv");
const port = process.env.PORT || 5000;
const logger = require("./middleware/logger");
const connectDB = require("./config/db");

//load env vars
dotenv.config({path: "./config/config.env"});

//connect to database
connectDB();


//route files
const bootcamps = require("./routes/bootcamps");

//create app
const app = express();

//body parser
app.use(express.json());

app.use(logger); //TODO: NOTE: if need to use Morgan as follow along, "16. Intro To Middleware video"

//mount routers
app.use('/api/v1/bootcamps', bootcamps);

const server = app.listen(
    port,
    console.log(`server is running in ${process.env.NODE_ENV} mode on port ${port}`)
);

//Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
    console.log(`Error: ${err.message}`);
    //close server and exit process if fallover
    server.close(() => process.exit(1));
})