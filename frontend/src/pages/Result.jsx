import {

useLocation

} from "react-router-dom";

import {

useEffect

} from "react";

import axios from "axios";

function Result(){

const location =
useLocation();

const score =
location.state?.score || 0;

const total =
location.state?.total || 0;

useEffect(()=>{

saveScore();

},[]);

const saveScore = async()=>{

try{

await axios.post(

"http://localhost:5001/api/scores/save",

{

name:"Player",

score:score

}

);

}

catch(err){

console.log(err);

}

}

return(

<div style={{

textAlign:"center",

marginTop:"100px"

}}>

<h1>

Quiz Finished 🎉

</h1>

<h2>

Score:

{score}

/

{total}

</h2>

</div>

)

}

export default Result;