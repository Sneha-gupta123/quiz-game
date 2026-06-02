const Score = require("../models/Score");

exports.saveScore = async(req,res)=>{

try{

const score = new Score({

name:req.body.name,

score:req.body.score

});

await score.save();

res.json({

message:"Score Saved"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

};

exports.getScores = async(req,res)=>{

try{

const scores = await Score.find()

.sort({

score:-1

});

res.json(scores);

}

catch(err){

res.status(500).json({

message:err.message

});

}

};