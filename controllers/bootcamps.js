const ErrorResponse = require("..//utils/errorResponse");
const Bootcamp = require("../models/Bootcamp");


//@desc Get all bootcamps
//@route GET /api/v1/bootcamps
//@access Public
exports.getBootcamps = async (req, res, next) => {
    //res.status(200).json({ success: true, msg: "show all bootcamps" });
    try {
        const bootcamps = await Bootcamp.find();
        res.status(200).json({
            success: true,
            count: bootcamps.length,
            data: bootcamps
        });
    } catch(err) {
        // res.status(400).json({success: false});
        next(err);
    }
}

//@desc Get single bootcamp
//@route GET /api/v1/bootcamps/:id
//@access Public
exports.getBootcamp = async (req, res, next) => {
    //res.status(200).json({ success: true, msg: `show bootcamp ${req.params.id}` });
    try {
        const bootcamp = await Bootcamp.findById(req.params.id);

        if(!bootcamp) {
            //pre tutorials in section 5
            //return res.status(400).json({success: false});

            //tutorial no.26 (per below comment)
            return next(new ErrorResponse(`Bootcamp not found with id of ${req.params.id}`, 404));
        }

        res.status(200).json({success: true, data: bootcamp});
    } catch(err) {
        //pre tutorials in section 5
        //res.status(400).json({success: false});

        //tutorial no.25 - setting up initial Error Handler Middleware
        //next(err);

       /*
        tutorial no.26 - setting up with a custom ErrorResponse Class (which extends the default Error class (a widely available TS type ES5 class))
        new extended Error class we want to use when we want to explicitly set a specific error response code + custom error message
       */
        next(new ErrorResponse(`Bootcamp not found with id of ${req.params.id}`, 404));

    }
}

//@desc Create new bootcamp
//@route POST /api/v1/bootcamps
//@access Private
exports.createBootcamp = async (req, res, next) => {
    //need data from client; log out req.body to check:
    // console.log(req.body);
    // res.status(200).json({ success: true, msg: "created a new bootcamp" });
    try {
        const bootcamp = await Bootcamp.create(req.body);
        res.status(201).json({
            success: true,
            data: bootcamp
        });
    } catch (err) {
        // console.log(err);
        //res.status(400).json({success: false});
        next(err);
    }
}


//@desc Update bootcamp
//@route PUT /api/v1/bootcamps/:id
//@access Private
exports.updateBootcamp = async (req, res, next) => {
    //res.status(200).json({ success: true, msg: `updated bootcamp ${req.params.id}` });
    try {
        const bootcamp = await Bootcamp.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                // new: true,
                returnDocument: "after",
                runValidators: true,
            });

        if (!bootcamp) {
            // return res.status(400).json({success: false});
            return next(new ErrorResponse(`Bootcamp not found with id of ${req.params.id}`, 404));
        }


        res.status(200).json({
            success: true,
            data: bootcamp
        });
    } catch (err) {
        // res.status(400).json({success: false});
        next(err);
    }


}

//@desc Delete bootcamp
//@route DELETE /api/v1/bootcamps/:id
//@access Private
exports.deleteBootcamp = async (req, res, next) => {
    //res.status(200).json({ success: true, msg: `deleted bootcamp ${req.params.id}` });
    try {
        const bootcamp = await Bootcamp.findByIdAndDelete(req.params.id);

        if (!bootcamp) {
            //return res.status(400).json({success: false});
            return next(new ErrorResponse(`Bootcamp not found with id of ${req.params.id}`, 404));
        }

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        //res.status(400).json({success: false});
        next(err);
    }

}