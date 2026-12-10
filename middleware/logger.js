//@desc Logs request to console
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.protocol}://${req.get("host")}${req.originalUrl} ${res.statusCode} ${res.statusMessage}`);
    next(); //always needed to allow to move onto the next middleware in the ordering, thus ordering is important!
}

module.exports = logger;