import { useState } from "react";
import axios from "axios";
import "../App.css";

function Register() {
    const [user, SetUser] = useState({ name: "", email: "", password: "" });
    const handleChange = (e) => {
        SetUser({ ...user, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/auth/register', user);
        alert('User Registered Successfully');
    };
    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" placeholder="Password" onChange={handleChange} />
            <button type="submit">Register</button>
        </form>
    );
}

export default Register;