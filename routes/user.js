const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middlewares.js");
const userController = require("../controller/users.js");


//signUp route
router
    .route("/signup")
    .get(userController.renderSignUpForm)
    .post(wrapAsync(userController.createUser)
    );


//login route
router
    .route("/login")
    .get(userController.renderLoginForm)
    .post( 
        saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: '/login', 
            failureFlash: true
        }),
        userController.loginUser
    );

router.get("/logout", userController.logoutUser);


module.exports = router;