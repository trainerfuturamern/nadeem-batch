const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");


// function sampleMiddleware(req,res, next){
//     console.log("Inside sampleMiddleware---------->");
//     // res.send("response from sampleMiddleware")
//     next();
    
// }

// app.use(sampleMiddleware);

app.use(cors({credentials:true, origin:true}));
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

app.use("/api/v1/user",userRoutes);

app.use("/api/v1/product",productRoutes);

app.use((err,req,res,next)=>{
    res.send(err.message);
});

module.exports = app;