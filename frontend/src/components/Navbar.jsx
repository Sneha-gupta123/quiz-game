import { Link } from "react-router-dom";

function Navbar(){

const style={

color:"white",

textDecoration:"none"

};

return(

<nav style={{

display:"flex",

justifyContent:"space-between",

padding:"20px 40px",

background:"#0f172a",

alignItems:"center"

}}>

<h2 style={{

color:"white"

}}>

Quiz Game

</h2>

<div style={{

display:"flex",

gap:"25px"

}}>

<Link style={style} to="/">Home</Link>

<Link style={style} to="/quiz">Quiz</Link>

<Link style={style} to="/leaderboard">

Leaderboard

</Link>

<Link style={style} to="/login">

Login

</Link>

<Link style={style} to="/register">

Register

</Link>

</div>

</nav>

)

}

export default Navbar;