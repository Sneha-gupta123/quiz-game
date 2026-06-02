import { useState } from "react";
import axios from "axios";

function Login(){

const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

try{

const response = await axios.post(

"http://localhost:5001/api/auth/login",

{

email,
password

}

);

alert(response.data.message);

}

catch(error){

console.log(error);

alert(

JSON.stringify(

error.response?.data ||

error.message

)

);

}

}

return(

<div style={{

display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh"

}}>

<form

onSubmit={handleSubmit}

style={{

display:"flex",
flexDirection:"column",
gap:"15px",
width:"300px"

}}

>

<h1>Login</h1>

<input

placeholder="Enter Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<input

type="password"

placeholder="Enter Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<button type="submit">

Login

</button>

</form>

</div>

)

}

export default Login;