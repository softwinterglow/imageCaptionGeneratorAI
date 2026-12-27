const express = require("express");
const router = express.Router();
const { registerUser,loginUser } = require("../Controller/auth.controller");
/*
POST / register
POST / login
GET / user[protected]
*/

router.post("/register",registerUser);
router.post("/login",loginUser);
 
 


module.exports = router;