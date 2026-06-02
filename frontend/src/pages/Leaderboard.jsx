import { useEffect,useState } from "react";

import axios from "axios";

function Leaderboard(){

const [scores,setScores]=useState([]);

useEffect(()=>{

fetchScores();

},[]);

const fetchScores = async()=>{

try{

const res = await axios.get(

"http://localhost:5001/api/scores"

);

setScores(

res.data

);

}

catch(err){

console.log(err);

}

}

return(

<div style={{

padding:"40px"

}}>

<h1>

Leaderboard 🏆

</h1>

{

scores.map(

(score,index)=>(

<div

key={index}

style={{

border:"1px solid black",

padding:"15px",

margin:"10px"

}}

>

<h3>

#{index+1}

</h3>

<p>

Name:

{score.name}

</p>

<p>

Score:

{score.score}

</p>

</div>

)

)

}

</div>

)

}

export default Leaderboard;