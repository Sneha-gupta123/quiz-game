const Question = require("../models/Question");

exports.addQuestion = async(req,res)=>{

try{

const question = new Question(req.body);

await question.save();

res.json({

message:"Question Added"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

}


exports.getQuestions = async(req,res)=>{

try{

const questions = await Question.find();

res.json(questions);

}

catch(err){

res.status(500).json({

message:err.message

});

}

}