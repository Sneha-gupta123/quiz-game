const User = require("../models/User");

const bcrypt = require("bcryptjs");

exports.register = async(req,res)=>{

try{

const {name,email,password}=req.body;

const existingUser = await User.findOne({

email

});

if(existingUser){

return res.status(400).json({

message:"User already exists"

});

}

const hashedPassword =
await bcrypt.hash(password,10);

const user = new User({

name,
email,
password:hashedPassword

});

await user.save();

res.status(201).json({

message:"Registered Successfully"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

}


exports.login = async(req,res)=>{

try{

const {email,password}=req.body;

const user =
await User.findOne({

email

});

if(!user){

return res.status(400).json({

message:"User Not Found"

});

}

const match =
await bcrypt.compare(

password,
user.password

);

if(!match){

return res.status(400).json({

message:"Invalid Password"

});

}

res.json({

message:"Login Successful"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

}