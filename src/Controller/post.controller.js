const postModel = require("../model/post.model");
const generateCaption = require("../services/ai.service");
const {v4:uuidv4} = require('uuid')
const uploadFile = require("../services/storage.service");

async function createPostController(req,res){
    const file = req.file;
  



    const base64Image = Buffer.from(file.buffer).toString('base64');
    // console.log("base64Image", base64Image);

    const caption = await generateCaption(base64Image);

    const result = await uploadFile(file.buffer, `${uuidv4()}`); 

     const post = await postModel.create({
        caption:caption,
        image:result.url,
        user:req.user._id

     })

    res.status(201).json({
        message:"post created successfully",
        post
    })
}

module.exports = {createPostController}