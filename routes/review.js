const express = require("express");
const router = express.Router({mergeParams : true});
const {listingSchema, reviewSchema} = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middlewares.js");
const Review = require("../models/review.js");
const reviewController = require("../controller/reviews.js");


//Post review route
router.post("/", isLoggedIn, validateReview, 
    wrapAsync(reviewController.createReview)
);

//Delete review route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);


module.exports = router;