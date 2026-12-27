const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
async function registerUser(req, res) {


 const { username, password } = req.body;

   const existingUser = await userModel.findOne({ username });
  if (existingUser) {
    return res.status(409).json({ message: "Username already exists" });
  }


  const user = await userModel.create({ username, password: await bcrypt.hash(password, 10) });
   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

   res.cookie("token", token);
  res.status(201).json({ message: "User registered successfully", user });
   
}

async function loginUser(req, res) {
  const { username, password } = req.body;  
  const user = await userModel.findOne({ username });
   if(!user){
    return res.status(401).json({ message: "Invalid username" });
   }
   const isPasswordValid = await bcrypt.compare(password, user.password);

   if(!isPasswordValid){
    return res.status(401).json({ message: "Invalid username or password" });
   }


    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(200).json({ message: "User logged in successfully", user });
}

module.exports = {
    registerUser,
    loginUser
}