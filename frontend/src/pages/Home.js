import { Link } from "react-router-dom";
import "../index.css";

function Home(){

 return(

  <div className="home-container">

   <div className="home-card">

    <h1>Task Management System</h1>

    <p>Manage your tasks efficiently</p>

    <div className="home-buttons">

     <Link to="/login">
      <button className="login-btn">Login</button>
     </Link>

     <Link to="/register">
      <button className="register-btn">Register</button>
     </Link>

    </div>

   </div>

  </div>

 );

}

export default Home;