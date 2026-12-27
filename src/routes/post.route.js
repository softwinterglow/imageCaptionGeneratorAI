const express = require('express');

const router = express.Router();
const multer = require("multer")
const authMiddleWare = require('../middlewares/auth.middleware');
const {createPostController} = require('../Controller/post.controller')

const upload = multer({storage: multer.memoryStorage()});

// POST /api/posts[protected]
router.post('/',authMiddleWare,upload.single('image'),createPostController);

module.exports = router; 