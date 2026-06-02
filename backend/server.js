const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

const authRoutes =
require("./routes/authRoutes");

const questionRoutes =
require("./routes/questionRoutes");

const scoreRoutes =
require("./routes/scoreRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use(

"/api/auth",

authRoutes

);

app.use(

"/api/questions",

questionRoutes

);

app.use(

"/api/scores",

scoreRoutes

);

mongoose.connect(

process.env.MONGO_URI

)

.then(()=>{

console.log(

"MongoDB Connected"

);

})

.catch((err)=>{

console.log(err);

});

app.get("/",(req,res)=>{

res.send(

"Quiz API Running"

);

});

app.get("/test",(req,res)=>{

res.send(

"Server working"

);

});

const PORT =
process.env.PORT || 5001;

app.listen(PORT,()=>{

console.log(

`Server Running on Port ${PORT}`

);

});