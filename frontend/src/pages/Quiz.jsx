import { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Quiz(){

const navigate = useNavigate();

const [questions,setQuestions] = useState([]);

const [current,setCurrent] = useState(0);

const [score,setScore] = useState(0);

useEffect(()=>{

fetchQuestions();

},[]);

const fetchQuestions = async()=>{

try{

const res = await axios.get(

"http://localhost:5001/api/questions"

);

setQuestions(

res.data

);

}

catch(err){

console.log(err);

}

};

const handleAnswer=(selected)=>{

let newScore = score;

if(

selected===

questions[current]

.correctAnswer

){

newScore++;

setScore(

newScore

);

}

if(

current+1 <

questions.length

){

setCurrent(

prev=>prev+1

);

}

else{

navigate(

"/result",

{

state:{

score:newScore,

total:

questions.length

}

}

);

}

};

if(

questions.length===0

){

return(

<div className="center">

<h1>

Loading...

</h1>

</div>

)

}

const question =

questions[current];

return(

<div className="container">

<div className="card">

<h1 style={{

marginBottom:"20px"

}}>

Quiz Game 🎯

</h1>

<h3 style={{

marginBottom:"15px",

color:"#555"

}}>

Question

{current+1}

/

{questions.length}

</h3>

<h2 style={{

marginBottom:"25px"

}}>

{question.question}

</h2>

{

question.options.map(

(option,index)=>(

<button

key={index}

onClick={()=>handleAnswer(

option

)}

style={{

display:"block",

width:"100%",

marginBottom:"15px"

}}

>

{option}

</button>

)

)

}

</div>

</div>

)

}

export default Quiz;