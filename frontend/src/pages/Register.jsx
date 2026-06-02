import { useState } from "react";
import axios from "axios";

function Register() {

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

try{

const response = await axios.post(

"http://localhost:5001/api/auth/register",

{

name,
email,
password

}

);

alert(response.data.message);

setName("");
setEmail("");
setPassword("");

}

catch(error){

console.log(error.response?.data);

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

<h1>Register</h1>

<input

type="text"

placeholder="Enter Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>

<input

type="email"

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

Register

</button>

</form>

</div>

)

}

export default Register;