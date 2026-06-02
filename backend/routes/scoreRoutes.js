const express = require("express");

const router = express.Router();

const {

saveScore,
getScores

}=require("../controllers/scoreController");

router.post(

"/save",

saveScore

);

router.get(

"/",

getScores

);

module.exports = router;