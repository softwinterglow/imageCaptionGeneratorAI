let express = require("express");
let app = express();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.route");
app.use(express.json());    
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/api/post", postRoutes);




module.exports = app;


