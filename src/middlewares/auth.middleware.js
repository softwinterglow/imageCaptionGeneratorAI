const jwt = require('jsonwebtoken');
const userModel = require('../model/user.model');

async function authMiddleWare (req, res,next){
   const token = req.cookies.token;
   if(!token){
      return res.status(401).json({ message: 'Unauthorized access, please login first' });
   }
  

   try{
       const decoded = jwt.verify(token, process.env.JWT_SECRET)
       const user = await userModel.findById({
        _id: decoded.id
       });
       req.user = user;
       next();
       

   }catch(err){
    return res.status(401).json({ message: 'Unauthorized access, please login first' }); 
   }

}

module.exports = authMiddleWare;