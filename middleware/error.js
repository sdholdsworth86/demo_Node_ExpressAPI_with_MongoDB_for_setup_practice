const ErrorResponse = require("../utils/errorResponse");
const errorHandler = (err, req, res, next) => {

    let error = { ...err };
    error.message = err.message; //setup generic error message

    //Log to console for dev
    console.log(err.stack);


    //Mongoose bad ObjectId
    // console.log(err.name);
    if (err.name === "CastError") {
        const message = `Resource not foind with the id of ${err.value}`;
        error = new ErrorResponse(message, 404);
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || "Server error" });
}

module.exports = errorHandler;