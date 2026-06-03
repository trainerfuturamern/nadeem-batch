const express = require("express");
const { userRegister, userLogin, userLogout } = require("../controllers/userController");
const router = express.Router();

// function sampleMiddleware(req,res, next){
//     console.log("Inside sampleMiddleware---------->");
//     // res.send("response from sampleMiddleware")
//     next();
    
// }

router.route("/register").post(userRegister);
router.route("/login").post(userLogin);
router.route("/logout").post(userLogout);

module.exports = router;