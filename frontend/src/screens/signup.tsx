import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"
 
const Signup: React.FC = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirm_password, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const redirect = useNavigate()

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError("");

        try {
            const res = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username,
                    password,
                    confirm_password
                })
            });

            const data = await res.json();

            if (data.error) return setError(data.error);
            if (data.message === "Signup Successful")  redirect("/login");
        } catch {
            setError("Something went wrong. Please try again.");
        }

    };
            

    return (
    <div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <p style={{fontSize: "16px"}}>Usernames must start with a capital letter</p>
            <p style={{fontSize: "16px"}}>Usernames must contain only alphanumerics and underscores</p>
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <input
                type="password"
                placeholder="Confirm Password"
                value={confirm_password}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <p style={{fontSize: "16px"}}>Passwords must contain at least 3 out of 4 of uppercase, lowercase, special character or digit</p>
            <p style={{fontSize: "16px"}}>Passwords must be a minimium of 8 charcters long</p>
            <p style={{fontSize: "16px"}}>Passwords must NOT contain your username</p>
            <button type="submit">Sign Up</button>
        </form>
        <li> <Link to="/">Home</Link> </li>
    </div> 
);

};
 

export default Signup;