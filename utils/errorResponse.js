class ErrorResponse extends Error {
    constructor(message, statusCode) {
        super(message); // calls the Error class we are extending's constructor (this also has its own message property)
        this.statusCode = statusCode;
    }
}

module.exports = ErrorResponse;